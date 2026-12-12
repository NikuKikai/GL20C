import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import type { Camera } from './types'
import { dateY, type Layout } from './layout'

type Point = { x: number; y: number }
export const MIN_ZOOM = 0.35
export const MAX_ZOOM = 1.65
export function scaleAt(camera: Camera, zoom: number, point: Point): Camera {
  const next = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom))
  const ratio = next / camera.zoom
  return { x: point.x - (point.x - camera.x) * ratio, y: point.y - (point.y - camera.y) * ratio, zoom: next }
}

export function useCanvas(layout: Layout) {
  const ref = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ width: 1200, height: 700 })
  const [camera, setCamera] = useState<Camera>({ x: 600, y: -3700, zoom: 0.85 })
  const current = useRef(camera)
  const [dragging, setDragging] = useState(false)
  const suppressClick = useRef(false)
  const pointers = useRef(new Map<number, Point>())
  const origins = useRef(new Map<number, Point>())
  const initialized = useRef(false)
  const bounds = useRef({ layout, size })
  bounds.current = { layout, size }

  const move = useCallback((next: Camera, nextLayout?: Layout) => {
    const { layout: previousLayout, size: s } = bounds.current
    const l = nextLayout ?? previousLayout
    const clamped = {
      ...next,
      x: Math.min(s.width - 72 - l.minX * next.zoom, Math.max(72 - l.maxX * next.zoom, next.x)),
      y: Math.min(180, Math.max(s.height * 0.45 - l.height * next.zoom, next.y)),
    }
    current.current = clamped
    setCamera(clamped)
  }, [])

  useEffect(() => {
    const element = ref.current!
    const preventNativeDrag = (event: DragEvent) => {
      const target = event.target instanceof Element ? event.target : event.target instanceof Node ? event.target.parentElement : null
      if (!target?.closest('.detail-back')) event.preventDefault()
    }
    element.addEventListener('dragstart', preventNativeDrag, true)
    return () => {
      element.removeEventListener('dragstart', preventNativeDrag, true)
    }
  }, [])

  useEffect(() => {
    const element = ref.current!
    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setSize({ width, height })
      if (!initialized.current) {
        initialized.current = true
        const zoom = width < 640 ? 0.72 : 0.9
        move({ x: width / 2, y: 112 - dateY('1971', bounds.current.layout.sections) * zoom, zoom })
      } else {
        move({ ...current.current, x: current.current.x + (width - bounds.current.size.width) / 2 })
      }
    })
    resize.observe(element)
    return () => resize.disconnect()
  }, [move])

  useEffect(() => {
    const element = ref.current!
    const wheel = (event: WheelEvent) => {
      if ((event.target as HTMLElement).closest('[data-ui]')) return
      event.preventDefault()
      if (event.ctrlKey || event.metaKey) {
        const rect = element.getBoundingClientRect()
        move(scaleAt(current.current, current.current.zoom * Math.exp(-event.deltaY * 0.006), { x: event.clientX - rect.left, y: event.clientY - rect.top }))
      } else {
        const multiplier = event.deltaMode === 1 ? 20 : event.deltaMode === 2 ? bounds.current.size.height : 1
        move({ ...current.current, x: current.current.x - (event.shiftKey ? event.deltaY : event.deltaX) * multiplier, y: current.current.y - (event.shiftKey ? 0 : event.deltaY) * multiplier })
      }
    }
    element.addEventListener('wheel', wheel, { passive: false })
    return () => element.removeEventListener('wheel', wheel)
  }, [move])

  const point = (event: ReactPointerEvent) => {
    const rect = ref.current!.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top }
  }
  const onPointerDown = (event: ReactPointerEvent) => {
    if (event.button !== 0 || (event.target as HTMLElement).closest('[data-ui]')) return
    // The canvas owns this gesture; do not start browser text selection or HTML dragging.
    event.preventDefault()
    window.getSelection()?.removeAllRanges()
    if (!pointers.current.size) suppressClick.current = false
    pointers.current.set(event.pointerId, point(event))
    origins.current.set(event.pointerId, point(event))
  }
  const onPointerMove = (event: ReactPointerEvent) => {
    const previous = pointers.current.get(event.pointerId)
    if (!previous) return
    const origin = origins.current.get(event.pointerId)!
    const next = point(event)
    if (!suppressClick.current && pointers.current.size === 1 && Math.hypot(next.x - origin.x, next.y - origin.y) < 5) return
    suppressClick.current = true
    setDragging(true)
    if (!ref.current!.hasPointerCapture(event.pointerId)) ref.current!.setPointerCapture(event.pointerId)
    const oldPoints = [...pointers.current.values()]
    pointers.current.set(event.pointerId, next)
    const newPoints = [...pointers.current.values()]
    if (oldPoints.length === 2) {
      const center = (points: Point[]) => ({ x: (points[0].x + points[1].x) / 2, y: (points[0].y + points[1].y) / 2 })
      const distance = (points: Point[]) => Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y)
      const oldCenter = center(oldPoints)
      const newCenter = center(newPoints)
      const scaled = scaleAt(current.current, current.current.zoom * distance(newPoints) / Math.max(1, distance(oldPoints)), oldCenter)
      move({ ...scaled, x: scaled.x + newCenter.x - oldCenter.x, y: scaled.y + newCenter.y - oldCenter.y })
    } else {
      move({ ...current.current, x: current.current.x + next.x - previous.x, y: current.current.y + next.y - previous.y })
    }
  }
  const onPointerUp = (event: ReactPointerEvent) => {
    pointers.current.delete(event.pointerId)
    origins.current.delete(event.pointerId)
    if (ref.current?.hasPointerCapture(event.pointerId)) ref.current.releasePointerCapture(event.pointerId)
    if (!pointers.current.size) {
      setDragging(false)
      window.setTimeout(() => { suppressClick.current = false }, 100)
    }
  }
  const zoomTo = (zoom: number) => move(scaleAt(current.current, zoom, { x: size.width / 2, y: size.height / 2 }))
  const goToDate = (date: string) => move({ ...current.current, y: 150 - dateY(date, bounds.current.layout.sections) * current.current.zoom })
  const reset = () => {
    const zoom = size.width < 640 ? 0.72 : 0.9
    move({ x: size.width / 2, y: 112 - dateY('1971', bounds.current.layout.sections) * zoom, zoom })
  }
  return { ref, camera, size, move, zoomTo, goToDate, reset, dragging, suppressClick, handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp } }
}
