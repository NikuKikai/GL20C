import { expect, it } from 'vitest'
import { avoidTimeAxis, AXIS_CLEARANCE } from './axisAvoidance'
import { CARD_WIDTH } from './layout'

it('keeps the entire enlarged card outside the fixed gutter through pan and zoom', () => {
  for (const zoom of [0.35, 0.72, 1, 1.65]) {
    for (const axisX of [-1200, 0, 321, 2400]) {
      for (let x = axisX - 500; x <= axisX + 500; x += 7) {
        const displayed = avoidTimeAxis(x, axisX, zoom)
        const left = displayed - CARD_WIDTH * 0.06
        const right = displayed + CARD_WIDTH * 1.06
        expect(right <= axisX - AXIS_CLEARANCE / zoom + 1e-8 || left >= axisX + AXIS_CLEARANCE / zoom - 1e-8).toBe(true)
        expect(avoidTimeAxis(x, axisX, zoom)).toBe(displayed)
      }
    }
  }
})

it('preserves positions outside the obstacle and never mutates world coordinates', () => {
  expect(avoidTimeAxis(-500, 0, 1)).toBe(-500)
  expect(avoidTimeAxis(500, 0, 1)).toBe(500)
  expect(avoidTimeAxis(-500, 1000, 1)).toBe(-500)
  expect(avoidTimeAxis(-500, 0, 1)).toBe(-500)
})
