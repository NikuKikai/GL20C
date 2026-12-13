import { expect, it } from 'vitest'
import { adaptLayoutToAxis, avoidTimeAxis, AXIS_CLEARANCE } from './axisAvoidance'
import { catalog } from './data'
import { buildLayout, CARD_WIDTH, EMPTY_LANE_WIDTH, pullTaut, sliceRange } from './layout'

it('keeps cards outside the time axis clearance without freezing screen motion during drag', () => {
  for (const zoom of [0.35, 0.72, 1, 1.65]) {
    for (const axisX of [-1200, 0, 321, 2400]) {
      for (let x = axisX - 500; x <= axisX + 500; x += 7) {
        const displayed = avoidTimeAxis(x, axisX, zoom)
        const left = displayed
        const right = displayed + CARD_WIDTH
        expect(right <= axisX - AXIS_CLEARANCE / zoom + 1e-8 || left >= axisX + AXIS_CLEARANCE / zoom - 1e-8).toBe(true)
        expect(avoidTimeAxis(x, axisX, zoom)).toBe(displayed)
      }
    }
    // Verify screen-space motion never hits a 0-velocity dead zone when panning right.
    const x = 100
    const center = x + CARD_WIDTH / 2
    for (const start of [center - 200, center + 10]) {
      const a = avoidTimeAxis(x, start, zoom) - start
      const b = avoidTimeAxis(x, start + 10, zoom) - (start + 10)
      expect(b).toBeLessThanOrEqual(a - 5 + 1e-8)
    }
  }
})

it('preserves positions outside the obstacle and never mutates world coordinates', () => {
  expect(avoidTimeAxis(-500, 0, 1)).toBe(-500)
  expect(avoidTimeAxis(500, 0, 1)).toBe(500)
  expect(avoidTimeAxis(-500, 1000, 1)).toBe(-500)
  expect(avoidTimeAxis(-500, 0, 1)).toBe(-500)
})

it('pulls polylines taut to remove unnecessary concave spikes unless squeezed from the opposite side', () => {
  const ys = [0, 100, 200]
  // Unconstrained on the right: 10 -> 2 -> 6 straightens directly from 10 to 6 (midpoint 8).
  expect(pullTaut(ys, [10, 2, 6], [100, 100, 100], 10, 6)).toEqual([10, 8, 6])
  // Squeezed from the right at y=100 (hi=4): bends only to 4.
  expect(pullTaut(ys, [10, 2, 6], [100, 4, 100], 10, 6)).toEqual([10, 4, 6])
})

it('narrows empty column segments and keeps polyline boundaries shared without overlap', () => {
  const configs = [
    { dimension: 'magazine' as const, collapsed: new Set<string>() },
    { dimension: 'magazine' as const, collapsed: new Set<string>(['shojo', 'unknown']) },
    { dimension: 'relationship' as const, collapsed: new Set<string>() },
  ]
  for (const { dimension, collapsed } of configs) {
    const base = buildLayout(catalog, dimension, collapsed, new Set())
    const snapshot = JSON.stringify(base)
    if (dimension === 'magazine' && collapsed.size === 0) {
      // Empty regions narrow to EMPTY_LANE_WIDTH instead of staying full card width,
      // and no polyline segment gets flattened beyond MAX_POLYLINE_SLOPE.
      const narrowSlices = base.lanes.filter((lane) => lane.rightXs.some((r, k) => Math.abs(r - lane.leftXs[k] - EMPTY_LANE_WIDTH) < 1e-6))
      expect(narrowSlices.length).toBeGreaterThan(40)
      for (const lane of base.lanes) {
        for (let k = 0; k < base.ys.length - 1; k++) {
          const dy = base.ys[k + 1] - base.ys[k]
          if (dy > 1) {
            const sl = Math.abs(lane.leftXs[k + 1] - lane.leftXs[k]) / dy
            const sr = Math.abs(lane.rightXs[k + 1] - lane.rightXs[k]) / dy
            expect(sl, `${lane.id} L k=${k} y=${base.ys[k].toFixed(1)}->${base.ys[k + 1].toFixed(1)} dy=${dy.toFixed(1)}`).toBeLessThanOrEqual(3.5)
            expect(sr, `${lane.id} R k=${k} y=${base.ys[k].toFixed(1)}->${base.ys[k + 1].toFixed(1)} dy=${dy.toFixed(1)}`).toBeLessThanOrEqual(3.5)
          }
        }
      }
    }
    for (const zoom of [0.35, 0.72, 1, 1.65]) {
      const step = Math.max(240, (base.maxX - base.minX) / 10)
      for (let axisX = base.minX; axisX <= base.maxX; axisX += step) {
        const adapted = adaptLayoutToAxis(base, collapsed, axisX, zoom)
        const laneById = new Map(adapted.lanes.map((l) => [l.id, l]))

        for (const p of adapted.works) {
          const lane = laneById.get(p.lane)!
          expect(p.x + CARD_WIDTH <= axisX - AXIS_CLEARANCE / zoom + 1e-8 || p.x >= axisX + AXIS_CLEARANCE / zoom - 1e-8).toBe(true)
          const [k0, k1] = sliceRange(p.y, adapted.ys)
          for (let k = k0; k <= k1; k++) {
            expect(p.x).toBeGreaterThanOrEqual(lane.leftXs[k] + 8 - 1e-8)
            expect(p.x + CARD_WIDTH).toBeLessThanOrEqual(lane.rightXs[k] - 8 + 1e-8)
          }
        }

        const visibleLanes = adapted.lanes.filter((lane, index, all) => !collapsed.has(lane.group) || all.findIndex((l) => l.group === lane.group) === index)
        for (let i = 0; i < visibleLanes.length - 1; i++) {
          for (let k = 0; k < adapted.ys.length; k++) {
            expect(Math.abs(visibleLanes[i].rightXs[k] - visibleLanes[i + 1].leftXs[k])).toBeLessThan(1e-6)
          }
        }
        if (dimension === 'magazine' && collapsed.size === 0 && zoom === 1) {
          let maxSlope = 0
          let worst = ''
          for (const lane of visibleLanes) {
            for (let k = 0; k < adapted.ys.length - 1; k++) {
              const dy = adapted.ys[k + 1] - adapted.ys[k]
              if (dy > 1) {
                const s = Math.max(Math.abs(lane.leftXs[k + 1] - lane.leftXs[k]), Math.abs(lane.rightXs[k + 1] - lane.rightXs[k])) / dy
                if (s > maxSlope) {
                  maxSlope = s
                  worst = `${lane.id} k=${k} dy=${dy.toFixed(1)} axisX=${axisX.toFixed(0)}`
                }
              }
            }
          }
          expect(maxSlope, worst).toBeLessThanOrEqual(4)
        }
      }
    }
    expect(JSON.stringify(base)).toBe(snapshot)
  }
})
