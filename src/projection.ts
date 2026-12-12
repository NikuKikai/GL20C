import { CARD_WIDTH } from './layout'
import type { Layout, PositionedWork } from './layout'

export const QUARTER_TURN = Math.PI / 2
export const AXIS_ROTATION_MS = 1100
export const DETAIL_ANIMATION_MS = 900
export interface Point3 { x: number; y: number; z: number }
export interface Rect { x: number; y: number; width: number; height: number }

export function rotateY(point: Point3, angle: number): Point3 {
  const cosine = Math.cos(angle)
  const sine = Math.sin(angle)
  return { x: point.x * cosine + point.z * sine, y: point.y, z: -point.x * sine + point.z * cosine }
}

// Orthographic projection preserves the month scale along the shared time axis.
export function projectWork(source: PositionedWork, target: PositionedWork, angle: number) {
  const point = rotateY({ x: source.x + CARD_WIDTH / 2, y: source.y, z: target.x + CARD_WIDTH / 2 }, angle)
  return { ...source, x: point.x - CARD_WIDTH / 2, y: point.y, depth: point.z }
}

export function projectLayouts(source: Layout, target: Layout, angle: number) {
  const targets = new Map(target.works.map((position) => [position.work.id, position]))
  const projected = source.works.map((position) => projectWork(position, targets.get(position.work.id)!, angle))
  const depthOrder = new Map([...projected].sort((a, b) => a.depth - b.depth).map((p, index) => [p.work.id, index + 5]))
  return projected.map((position) => ({ ...position, zIndex: depthOrder.get(position.work.id)! }))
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
