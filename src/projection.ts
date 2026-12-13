import type { Layout, PositionedWork } from './layout'

export const QUARTER_TURN = Math.PI / 2
export const AXIS_ROTATION_MS = 600
export const DETAIL_ANIMATION_MS = 480
export interface Rect { x: number; y: number; width: number; height: number }

// Direct linear interpolation between source and target layout positions.
export function projectWork(source: PositionedWork, target: PositionedWork, angle: number) {
  const t = Math.max(0, Math.min(1, angle / QUARTER_TURN))
  return {
    ...source,
    x: source.x + (target.x - source.x) * t,
    y: source.y + (target.y - source.y) * t,
    depth: 0,
  }
}

export function projectLayouts(source: Layout, target: Layout, angle: number) {
  const targets = new Map(target.works.map((position) => [position.work.id, position]))
  return source.works.map((position, index) => ({
    ...projectWork(position, targets.get(position.work.id)!, angle),
    zIndex: index + 5,
  }))
}

export function smoothStep(progress: number) {
  const t = Math.max(0, Math.min(1, progress))
  return t * t * (3 - 2 * t)
}

export function detailTarget(width: number, height: number): Rect {
  const gap = width <= 760 ? 14 : 30
  const cardWidth = Math.min(width - gap * 2, 1000)
  return { x: (width - cardWidth) / 2, y: gap, width: cardWidth, height: height - gap * 2 }
}

export function detailFrame(origin: Rect, target: Rect, progress: number) {
  const mix = (a: number, b: number) => a + (b - a) * progress
  return { x: mix(origin.x, target.x), y: mix(origin.y, target.y), width: mix(origin.width, target.width), height: mix(origin.height, target.height), angle: progress * Math.PI }
}
