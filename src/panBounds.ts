export const PAN_EDGE_PADDING = 24
const HOVER_SCALE = 1.12

export interface HorizontalBounds { minX: number; maxX: number }
interface ColumnEdges { leftXs: readonly number[]; rightXs: readonly number[] }
interface DisplayedScene extends HorizontalBounds { lanes?: readonly ColumnEdges[]; bands?: readonly ColumnEdges[] }

export function horizontalDisplayBounds(scenes: readonly DisplayedScene[], works: readonly { x: number }[], cardWidth: number): HorizontalBounds {
  const hoverOverhang = cardWidth * (HOVER_SCALE - 1) / 2
  const lefts = [...scenes.map((scene) => scene.minX), ...works.map((work) => work.x - hoverOverhang)]
  const rights = [...scenes.map((scene) => scene.maxX), ...works.map((work) => work.x + cardWidth + hoverOverhang)]
  for (const scene of scenes) {
    for (const column of [...(scene.lanes || []), ...(scene.bands || [])]) {
      // Animated polylines can extend beyond cached lane summary bounds.
      const xs = [...column.leftXs, ...column.rightXs]
      if (xs.length) {
        lefts.push(Math.min(...xs))
        rights.push(Math.max(...xs))
      }
    }
  }
  return {
    minX: (lefts.length ? Math.min(...lefts) : 0) - PAN_EDGE_PADDING,
    maxX: (rights.length ? Math.max(...rights) : 0) + PAN_EDGE_PADDING,
  }
}

export function horizontalPanEnvelope(scenes: readonly (DisplayedScene & { works: readonly { x: number }[] })[], cardWidth: number, axisClearance: number): HorizontalBounds {
  const bounds = horizontalDisplayBounds(scenes, scenes.flatMap((scene) => scene.works), cardWidth)
  // Reserve displacement on both sides without feeding camera-dependent avoidance back into its limits.
  const avoidanceAllowance = 2 * (axisClearance + cardWidth / 2)
  return { minX: bounds.minX - avoidanceAllowance, maxX: bounds.maxX + avoidanceAllowance }
}

export function clampHorizontalPan(x: number, width: number, { minX, maxX }: HorizontalBounds) {
  return maxX - minX <= width
    ? (width - minX - maxX) / 2
    : Math.min(-minX, Math.max(width - maxX, x))
}
