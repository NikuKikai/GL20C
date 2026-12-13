import { useEffect, useRef, useState } from 'react'
import type { Band, Lane, Layout } from './layout'

const JUMP_DURATION_MS = 280

interface JumpAnim {
  start: number
  workOffsets: Map<string, number>
  laneOffsets: Map<string, { leftXs: number[]; rightXs: number[] }>
}

export function useJumpAnimation(target: Layout, baseWorks: Layout['works'], axisX: number, dimensionKey: string, enabled: boolean): Layout {
  const prevSides = useRef(new Map<string, number>())
  const prevKey = useRef(dimensionKey)
  const prevRendered = useRef<{ works: Map<string, number>; lanes: Map<string, { leftXs: number[]; rightXs: number[] }> }>({
    works: new Map(),
    lanes: new Map(),
  })
  const animRef = useRef<JumpAnim | null>(null)
  const [, setTick] = useState(0)

  const cardWidth = target.cardWidth
  const now = performance.now()
  if (!enabled || prevKey.current !== dimensionKey) {
    animRef.current = null
    prevKey.current = dimensionKey
    prevSides.current = new Map(baseWorks.map((p) => [p.work.id, p.x + cardWidth / 2 < axisX ? -1 : 1]))
  } else {
    let switched = false
    for (const p of baseWorks) {
      const side = p.x + cardWidth / 2 < axisX ? -1 : 1
      const previous = prevSides.current.get(p.work.id)
      if (previous !== undefined && previous !== side) switched = true
      prevSides.current.set(p.work.id, side)
    }
    if (switched) {
      const workOffsets = new Map<string, number>()
      const laneOffsets = new Map<string, { leftXs: number[]; rightXs: number[] }>()
      for (const p of target.works) {
        const prevX = prevRendered.current.works.get(p.work.id)
        if (prevX !== undefined && Math.abs(prevX - p.x) > 1) workOffsets.set(p.work.id, prevX - p.x)
      }
      for (const lane of target.lanes) {
        const prev = prevRendered.current.lanes.get(lane.id)
        if (prev && prev.leftXs.length === lane.leftXs.length) {
          let changed = false
          const leftXs = lane.leftXs.map((x, k) => {
            const d = prev.leftXs[k] - x
            if (Math.abs(d) > 1) changed = true
            return d
          })
          const rightXs = lane.rightXs.map((x, k) => {
            const d = prev.rightXs[k] - x
            if (Math.abs(d) > 1) changed = true
            return d
          })
          if (changed) laneOffsets.set(lane.id, { leftXs, rightXs })
        }
      }
      if (workOffsets.size || laneOffsets.size) animRef.current = { start: now, workOffsets, laneOffsets }
    }
  }

  let rem = 0
  if (animRef.current) {
    const progress = Math.min(1, Math.max(0, (now - animRef.current.start) / JUMP_DURATION_MS))
    rem = (1 - progress) ** 3
    if (progress >= 1) animRef.current = null
  }

  const anim = rem > 0 ? animRef.current : null
  let result = target
  if (anim) {
    const works = target.works.map((p) => {
      const offset = anim.workOffsets.get(p.work.id)
      return offset ? { ...p, x: p.x + offset * rem } : p
    })
    const lanes: Lane[] = target.lanes.map((lane) => {
      const offset = anim.laneOffsets.get(lane.id)
      if (!offset || offset.leftXs.length !== lane.leftXs.length) return lane
      let minLeft = Infinity
      let maxRight = -Infinity
      const leftXs = lane.leftXs.map((x, k) => {
        const v = x + offset.leftXs[k] * rem
        if (v < minLeft) minLeft = v
        return v
      })
      const rightXs = lane.rightXs.map((x, k) => {
        const v = x + offset.rightXs[k] * rem
        if (v > maxRight) maxRight = v
        return v
      })
      return { ...lane, x: minLeft, width: maxRight - minLeft, leftXs, rightXs }
    })
    const bands: Band[] = target.bands.map((band) => {
      const matching = lanes.filter((lane) => lane.group === band.id)
      if (!matching.length) return band
      const first = matching[0]
      const last = matching.at(-1)!
      const minLeft = Math.min(...first.leftXs)
      const maxRight = Math.max(...last.rightXs)
      return { ...band, x: minLeft, width: maxRight - minLeft, leftXs: first.leftXs, rightXs: last.rightXs }
    })
    const minX = lanes.length ? Math.min(...lanes.map((l) => l.x)) - 80 : target.minX
    const maxX = lanes.length ? Math.max(...lanes.map((l) => l.x + l.width)) + 80 : target.maxX
    result = { ...target, works, lanes, bands, minX, maxX }
  }

  prevRendered.current = {
    works: new Map(result.works.map((p) => [p.work.id, p.x])),
    lanes: new Map(result.lanes.map((l) => [l.id, { leftXs: l.leftXs, rightXs: l.rightXs }])),
  }

  useEffect(() => {
    if (!animRef.current) return
    const frame = window.requestAnimationFrame(() => setTick((t) => t + 1))
    return () => window.cancelAnimationFrame(frame)
  })

  return result
}
