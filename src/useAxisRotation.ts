import { useLayoutEffect, useRef, useState } from 'react'
import { dimensions } from './dimensions'
import { AXIS_ROTATION_MS, QUARTER_TURN, smoothStep } from './projection'

interface Rotation { from: string; to: string; angle: number; running: boolean }

export function useAxisRotation(dimension: string) {
  const initial: Rotation = { from: dimensions[0].id, to: dimensions[1]?.id ?? dimensions[0].id, angle: 0, running: false }
  const [rotation, setRotation] = useState(initial)
  const current = useRef(initial)
  const settled = useRef(dimensions[0].id)
  const animation = useRef(0)

  useLayoutEffect(() => {
    cancelAnimationFrame(animation.current)
    let frame = current.current
    if (dimension !== frame.from && dimension !== frame.to) {
      frame = { from: settled.current, to: dimension, angle: 0, running: false }
    }
    const target = dimension === frame.from ? 0 : QUARTER_TURN
    const startAngle = frame.angle
    const duration = AXIS_ROTATION_MS * Math.abs(target - startAngle) / QUARTER_TURN
    const start = performance.now()
    const tick = (now: number) => {
      const progress = duration ? Math.min(1, (now - start) / duration) : 1
      const next = { ...frame, angle: startAngle + (target - startAngle) * smoothStep(progress), running: progress < 1 }
      current.current = next
      setRotation(next)
      if (progress < 1) animation.current = requestAnimationFrame(tick)
      else settled.current = dimension
    }
    tick(start)
    return () => cancelAnimationFrame(animation.current)
  }, [dimension])

  return rotation
}
