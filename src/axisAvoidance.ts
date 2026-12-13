import { CARD_WIDTH } from './layout'

export const AXIS_CLEARANCE = 44
const HOVER_OVERHANG = CARD_WIDTH * 0.06

// Apply screen-space clearance after projection, without changing the 3D layout.
export function avoidTimeAxis(x: number, axisX: number, zoom: number) {
  const center = x + CARD_WIDTH / 2
  const clearance = AXIS_CLEARANCE / zoom + HOVER_OVERHANG
  return center < axisX
    ? Math.min(x, axisX - clearance - CARD_WIDTH)
    : Math.max(x, axisX + clearance)
}
