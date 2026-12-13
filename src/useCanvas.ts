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

export function useCanvas() {
  const ref = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ width: 1200, height: 700 })
  const [camera, setCamera] = useState<Camera>({ x: 600, y: -3700, zoom: 0.9 })
  const current = useRef(camera)
  const [dragging, setDragging] = useState(false)
  const suppressClick = useRef(false)
  const pointers = useRef(new Map<number, Point>())
  const origins = useRef(new Map<number, Point>())
  const initialized = useRef(false)
  const bounds = useRef<{ layout: Layout | null; size: { width: number; height: number } }>({ layout: null, size })
  bounds.current.size = size
  const syncLayout = (layout: Layout) => { bounds.current.layout = layout }

  const move = useCallback((next: Camera, nextLayout?: Layout) => {
    const { layout: previousLayout, size: s } = bounds.current
    const l = nextLayout ?? previousLayout
    const zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, next.zoom))
    let x = next.x
    let y = next.y
    if (l) {
      const spanX = l.maxX - l.minX
      x = spanX <= s.width
        ? (s.width - (l.minX + l.maxX)) / 2
        : Math.min(-l.minX, Math.max(s.width - l.maxX, next.x))
      const headerOffset = 74
      const minY = Math.min(headerOffset, s.height - l.height)
      y = Math.min(headerOffset, Math.max(minY, next.y))
    }
    const clamped = { zoom, x, y }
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
        const l = bounds.current.layout
        if (l) move({ x: width / 2, y: 112 - dateY('1971', l.sections, l.yearHeight), zoom })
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
        const nextZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, current.current.zoom * Math.exp(-event.deltaY * 0.006)))
        move({ ...current.current, zoom: nextZoom })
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
      const nextZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, current.current.zoom * distance(newPoints) / Math.max(1, distance(oldPoints))))
      move({ zoom: nextZoom, x: current.current.x + newCenter.x - oldCenter.x, y: current.current.y + newCenter.y - oldCenter.y })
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
  const zoomTo = (zoom: number) => move({ ...current.current, zoom })
  const goToDate = (date: string) => {
    const l = bounds.current.layout
    if (l) move({ ...current.current, y: 150 - dateY(date, l.sections, l.yearHeight) })
  }
  const reset = (nextLayout?: Layout) => {
    const zoom = size.width < 640 ? 0.72 : 0.9
    const l = nextLayout ?? bounds.current.layout
    if (l) move({ x: size.width / 2, y: 112 - dateY('1971', l.sections, l.yearHeight), zoom }, l)
  }
  return { ref, camera, size, move, zoomTo, goToDate, reset, syncLayout, dragging, suppressClick, handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp } }
}
