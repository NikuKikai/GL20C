import { describe, expect, it } from 'vitest'
import { clampHorizontalPan, horizontalDisplayBounds, horizontalPanEnvelope, PAN_EDGE_PADDING } from './panBounds'
import { catalog } from './data'
import { buildLayout } from './layout'
import { adaptLayoutToAxis, AXIS_CLEARANCE } from './axisAvoidance'

describe('displayed horizontal pan bounds', () => {
  it('makes axis-displaced cards and columns reachable beyond the original layout limits', () => {
    const original = { minX: -400, maxX: 900 }
    const displayed = { minX: -610, maxX: 1180 }
    const cards = [{ x: -640 }, { x: 1100 }]
    const width = 168
    const bounds = horizontalDisplayBounds([displayed], cards, width)
    const leftCamera = clampHorizontalPan(10000, 800, bounds)
    const rightCamera = clampHorizontalPan(-10000, 800, bounds)
    expect(leftCamera).toBeGreaterThan(clampHorizontalPan(10000, 800, original))
    expect(rightCamera).toBeLessThan(clampHorizontalPan(-10000, 800, original))
    expect(leftCamera + cards[0].x - width * 0.06).toBeCloseTo(PAN_EDGE_PADDING)
    expect(rightCamera + cards[1].x + width * 1.06).toBeCloseTo(800 - PAN_EDGE_PADDING)
    expect(leftCamera + displayed.minX).toBeGreaterThanOrEqual(PAN_EDGE_PADDING)
    expect(rightCamera + displayed.maxX).toBeLessThanOrEqual(800 - PAN_EDGE_PADDING)
  })

  it('includes both visible column planes and moving cards during an axis switch', () => {
    const bounds = horizontalDisplayBounds([{ minX: -800, maxX: 500 }, { minX: -200, maxX: 1200 }], [{ x: -1000 }, { x: 1300 }], 200)
    expect(clampHorizontalPan(10000, 390, bounds) - 1012).toBeCloseTo(PAN_EDGE_PADDING)
    expect(clampHorizontalPan(-10000, 390, bounds) + 1512).toBeCloseTo(390 - PAN_EDGE_PADDING)
  })

  it('centers a folded scene that fits and reclamps when the viewport grows', () => {
    const bounds = horizontalDisplayBounds([{ minX: -100, maxX: 100 }], [{ x: -80 }], 160)
    for (const width of [390, 1280]) {
      const x = clampHorizontalPan(-10000, width, bounds)
      expect(x + bounds.minX).toBeCloseTo(width - x - bounds.maxX)
      expect(clampHorizontalPan(10000, width, bounds)).toBeCloseTo(x)
    }
  })

  it('uses the actual polyline points when animated columns exceed their cached bounds', () => {
    const bounds = horizontalDisplayBounds([{
      minX: -400, maxX: 500,
      lanes: [{ leftXs: [-600, -450], rightXs: [-350, -200] }],
      bands: [{ leftXs: [300, 350], rightXs: [900, 800] }],
    }], [], 168)
    expect(clampHorizontalPan(10000, 800, bounds) - 600).toBe(PAN_EDGE_PADDING)
    expect(clampHorizontalPan(-10000, 800, bounds) + 900).toBe(800 - PAN_EDGE_PADDING)
  })

  it('keeps limits stable through repeated outward drags and contains axis-displaced columns', () => {
    for (const dimension of ['magazine', 'relationship']) {
      for (const cardScale of [0.35, 0.72, 1.65]) {
        const collapsed = new Set<string>()
        const base = buildLayout(catalog, dimension, collapsed, new Set(), { cardScale })
        const bounds = horizontalPanEnvelope([base], base.cardWidth, AXIS_CLEARANCE)
        for (const width of [390, 1280]) {
          for (const direction of [-1, 1]) {
            const edgeX = clampHorizontalPan(direction * 100000, width, bounds)
            let x = edgeX
            for (let i = 0; i < 10; i++) {
              x = clampHorizontalPan(x + direction * 500, width, bounds)
              expect(x).toBe(edgeX)
            }
            const adapted = adaptLayoutToAxis(base, collapsed, width / 2 - edgeX, 1)
            const actual = horizontalDisplayBounds([adapted], adapted.works, base.cardWidth)
            expect(actual.minX).toBeGreaterThanOrEqual(bounds.minX)
            expect(actual.maxX).toBeLessThanOrEqual(bounds.maxX)
          }
        }
      }
    }
  })
})
