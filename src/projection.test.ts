import { describe, expect, it } from 'vitest'
import { catalog } from './data'
import { buildLayout, CARD_WIDTH } from './layout'
import { detailFrame, detailTarget, projectLayouts, QUARTER_TURN, rotateY } from './projection'

const source = buildLayout(catalog, 'magazine', new Set(), new Set())
const target = buildLayout(catalog, 'relationship', new Set(), new Set())

describe('rigid Y-axis rotation and orthographic projection', () => {
  it('preserves each point radius, its vertical coordinate, and pairwise distances', () => {
    const first = { x: -240, y: 100, z: 730 }
    const second = { x: 550, y: 320, z: -90 }
    const distance = (a: typeof first, b: typeof first) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z)
    for (const angle of [0, 0.17, 0.6, 1.1, QUARTER_TURN]) {
      const a = rotateY(first, angle)
      const b = rotateY(second, angle)
      expect(a.y).toBe(first.y)
      expect(Math.hypot(a.x, a.z)).toBeCloseTo(Math.hypot(first.x, first.z))
      expect(distance(a, b)).toBeCloseTo(distance(first, second))
    }
  })
  it('matches both layouts exactly without changing any card height during the turn', () => {
    const initial = projectLayouts(source, target, 0)
    const final = projectLayouts(source, target, QUARTER_TURN)
    for (let i = 0; i < source.works.length; i++) {
      expect(initial[i].x).toBeCloseTo(source.works[i].x)
      expect(final[i].x).toBeCloseTo(target.works[i].x)
      expect(source.works[i].y).toBe(target.works[i].y)
      expect(initial[i].y).toBe(final[i].y)
    }
  })
  it('uses the same angle for all works and retraces the identical orbit when reversed', () => {
    for (const angle of [0.1, 0.4, 0.8, 1.2]) {
      const projected = projectLayouts(source, target, angle)
      for (let i = 0; i < projected.length; i++) {
        const x = source.works[i].x + CARD_WIDTH / 2
        const z = target.works[i].x + CARD_WIDTH / 2
        expect(projected[i].x + CARD_WIDTH / 2).toBeCloseTo(x * Math.cos(angle) + z * Math.sin(angle))
      }
      const reversed = projectLayouts(source, target, QUARTER_TURN - (QUARTER_TURN - angle))
      reversed.forEach((position, index) => {
        expect(position.x).toBeCloseTo(projected[index].x, 9)
        expect(position.depth).toBeCloseTo(projected[index].depth, 9)
        expect(position.y).toBe(projected[index].y)
      })
    }
  })
  it('keeps shared time coordinates when categories and decades are collapsed', () => {
    const a = buildLayout(catalog, 'magazine', new Set(['shojo']), new Set([1970]))
    const b = buildLayout(catalog, 'relationship', new Set(['unknown']), new Set([1970]))
    expect(a.works.map((w) => w.y)).toEqual(b.works.map((w) => w.y))
  })
  it('returns to the original coordinates after repeated turns and group folding', () => {
    for (const folded of [false, true, false, true, false]) {
      const a = buildLayout(catalog, 'magazine', new Set(folded ? ['shojo'] : []), new Set([1970]))
      const b = buildLayout(catalog, 'relationship', new Set(folded ? ['unknown'] : []), new Set([1970]))
      for (let turn = 0; turn < 6; turn++) {
        const out = projectLayouts(a, b, QUARTER_TURN)
        const back = projectLayouts(a, b, 0)
        for (let i = 0; i < a.works.length; i++) {
          expect(out[i].x).toBeCloseTo(b.works[i].x, 9)
          expect(back[i].x).toBeCloseTo(a.works[i].x, 9)
          expect(back[i].y).toBe(a.works[i].y)
        }
      }
    }
  })
})

describe('same-card expansion geometry', () => {
  const origin = { x: 410, y: 220, width: 130, height: 180 }
  const viewport = detailTarget(1280, 720)
  it('starts at the actual source card and returns fully to it before removal', () => {
    expect(detailFrame(origin, viewport, 0)).toEqual({ ...origin, angle: 0 })
    expect(detailFrame(origin, viewport, 1)).toEqual({ ...viewport, angle: Math.PI })
    expect(detailFrame(origin, viewport, 0.01).width).toBeGreaterThan(origin.width)
    expect(detailFrame(origin, viewport, 0).angle).toBe(0)
  })
  it('uses one reversible path for both opening and closing', () => {
    const opening = [0, 0.2, 0.5, 0.8, 1].map((t) => detailFrame(origin, viewport, t))
    const closing = [1, 0.8, 0.5, 0.2, 0].map((t) => detailFrame(origin, viewport, t))
    expect(closing.reverse()).toEqual(opening)
    const mobile = detailTarget(390, 844)
    expect(mobile).toEqual({ x: 14, y: 14, width: 362, height: 816 })
  })
})
