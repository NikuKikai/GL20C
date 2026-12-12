import { useLayoutEffect, useRef } from 'react'
import { flushSync } from 'react-dom'
import type { RefObject } from 'react'
import { DETAIL_ANIMATION_MS, detailFrame, detailTarget, smoothStep } from './projection'
import type { Rect } from './projection'

export function useCardExpansion(ref: RefObject<HTMLDivElement | null>, expanded: boolean, closing: boolean, onClosed: () => void, onProgress: (progress: number) => void) {
  const origin = useRef<Rect | null>(null)
  const progress = useRef(0)
  const animation = useRef(0)
  const callbacks = useRef({ onClosed, onProgress })
  callbacks.current = { onClosed, onProgress }

  const capture = () => {
    const surface = ref.current!.querySelector('.card-surface')!
    const rect = surface.getBoundingClientRect()
    origin.current = { x: rect.x, y: rect.y, width: rect.width, height: rect.height }
  }

  useLayoutEffect(() => {
    const element = ref.current
    if (!expanded || !element || !origin.current) return
    const flipper = element.querySelector<HTMLElement>('.card-flipper')!
    const apply = (value: number) => {
      const frame = detailFrame(origin.current!, detailTarget(window.innerWidth, window.innerHeight), value)
      Object.assign(element.style, { left: `${frame.x}px`, top: `${frame.y}px`, width: `${frame.width}px`, height: `${frame.height}px` })
      flipper.style.transform = `rotateY(${frame.angle}rad)`
      element.dataset.detailProgress = String(value)
      progress.current = value
      callbacks.current.onProgress(value)
    }
    if (!element.matches(':popover-open')) {
      apply(0)
      element.showPopover()
      element.focus({ preventScroll: true })
    }
    const startValue = progress.current
    const target = closing ? 0 : 1
    const duration = DETAIL_ANIMATION_MS * Math.abs(target - startValue)
    const start = performance.now()
    const tick = (now: number) => {
      const elapsed = duration ? Math.min(1, (now - start) / duration) : 1
      apply(startValue + (target - startValue) * smoothStep(elapsed))
      if (elapsed < 1) animation.current = requestAnimationFrame(tick)
      else if (closing) {
        // Retain the same node in the top layer until it reaches the original rectangle.
        element.hidePopover()
        delete element.dataset.detailProgress
        flushSync(() => callbacks.current.onClosed())
        element.focus({ preventScroll: true })
      } else element.querySelector<HTMLButtonElement>('.detail-close')?.focus({ preventScroll: true })
    }
    animation.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(animation.current)
  }, [expanded, closing, ref])

  return capture
}
