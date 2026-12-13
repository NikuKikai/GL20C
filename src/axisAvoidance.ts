import { buildTautEdges, CARD_WIDTH, EMPTY_LANE_WIDTH, sliceRange, slopeLimit } from './layout'
import type { Band, Lane, Layout } from './layout'

export const AXIS_CLEARANCE = 30
const PARTING_SLOPE = 0.5
const LANE_MARGIN = 18
const CARD_PAD_Y = 12

// Smoothly part cards around the fixed time axis so dragging never freezes in a dead zone.
export function avoidTimeAxis(x: number, axisX: number, zoom: number, cardWidth = CARD_WIDTH) {
  const center = x + cardWidth / 2
  const clearance = AXIS_CLEARANCE / zoom
  const reach = clearance + cardWidth / 2
  const distance = Math.abs(center - axisX)
  const shift = Math.max(0, reach - PARTING_SLOPE * distance)
  return center < axisX ? x - shift : x + shift
}

export function adaptLayoutToAxis(layout: Layout, collapsedGroups: ReadonlySet<string>, axisX: number, zoom: number): Layout {
  const { ys, cardWidth, cardHeight } = layout
  const pad = Math.max(10, Math.round(LANE_MARGIN * (cardWidth / CARD_WIDTH)))
  const slices = ys.length
  const cols: { key: string; leftXs: number[]; rightXs: number[]; works: Layout['works'] }[] = []
  const colIndexByLane = new Map<string, number>()

  for (const lane of layout.lanes) {
    const key = collapsedGroups.has(lane.group) ? `group:${lane.group}` : lane.id
    let index = cols.findIndex((c) => c.key === key)
    if (index < 0) {
      index = cols.length
      cols.push({ key, leftXs: lane.leftXs, rightXs: lane.rightXs, works: [] })
    }
    colIndexByLane.set(lane.id, index)
  }
  for (const work of layout.works) {
    const index = colIndexByLane.get(work.lane)
    if (index !== undefined) cols[index].works.push(work)
  }

  const count = cols.length
  const shiftL = Array.from({ length: count }, () => new Array<number>(slices).fill(0))
  const shiftR = Array.from({ length: count }, () => new Array<number>(slices).fill(0))
  const newLeft = cols.map((c) => [...c.leftXs])
  const newRight = cols.map((c) => [...c.rightXs])
  const workX = new Map<string, number>()
  let anyMoved = false

  for (let i = count - 1; i >= 0; i--) {
    const col = cols[i]
    for (let k = 0; k < slices; k++) {
      const s = i < count - 1 ? Math.max(0, col.rightXs[k] - newLeft[i + 1][k]) : 0
      shiftL[i][k] = s
      newLeft[i][k] = col.leftXs[k] - s
    }
    for (const p of col.works) {
      if (p.x + cardWidth / 2 < axisX) {
        const [k0, k1] = sliceRange(p.y, ys, cardHeight)
        let maxShift = 0
        for (let k = k0; k <= k1; k++) {
          if (shiftL[i][k] > maxShift) maxShift = shiftL[i][k]
        }
        const shifted = Math.min(p.x - maxShift, avoidTimeAxis(p.x, axisX, zoom, cardWidth))
        if (Math.abs(shifted - p.x) > 1e-4) anyMoved = true
        workX.set(p.work.id, shifted)
        for (let k = k0; k <= k1; k++) {
          if (shifted - pad < newLeft[i][k]) newLeft[i][k] = shifted - pad
        }
      }
    }
  }

  for (let i = 0; i < count; i++) {
    const col = cols[i]
    for (let k = 0; k < slices; k++) {
      const s = i > 0 ? Math.max(0, newRight[i - 1][k] - col.leftXs[k]) : 0
      shiftR[i][k] = s
      newRight[i][k] = col.rightXs[k] + s
    }
    for (const p of col.works) {
      if (p.x + cardWidth / 2 >= axisX) {
        const [k0, k1] = sliceRange(p.y, ys, cardHeight)
        let maxShift = 0
        for (let k = k0; k <= k1; k++) {
          if (shiftR[i][k] > maxShift) maxShift = shiftR[i][k]
        }
        const shifted = Math.max(p.x + maxShift, avoidTimeAxis(p.x, axisX, zoom, cardWidth))
        if (Math.abs(shifted - p.x) > 1e-4) anyMoved = true
        workX.set(p.work.id, shifted)
        for (let k = k0; k <= k1; k++) {
          if (shifted + cardWidth + pad > newRight[i][k]) newRight[i][k] = shifted + cardWidth + pad
        }
      }
    }
  }

  if (!anyMoved || count === 0) return layout

  // Propagate MAX_POLYLINE_SLOPE outward away from axisX so displaced cards never flatten polylines.
  const allItems = cols.flatMap((col, c) => col.works.map((p) => ({
    id: p.work.id,
    col: c,
    y: p.y,
    leftSide: p.x + cardWidth / 2 < axisX,
    x: workX.get(p.work.id) ?? p.x,
  })))
  const slopeMinDx = (left: typeof allItems[number], right: typeof allItems[number]) => {
    const vGap = Math.max(0, left.y - (right.y + cardHeight + 2 * CARD_PAD_Y), right.y - (left.y + cardHeight + 2 * CARD_PAD_Y))
    const colDiff = right.col - left.col
    const baseMinDx = cardWidth + pad * 2 + (colDiff - 1) * EMPTY_LANE_WIDTH
    return baseMinDx - slopeLimit(colDiff) * vGap
  }
  const byColDesc = [...allItems].sort((a, b) => b.col - a.col || a.y - b.y)
  for (let i = 0; i < byColDesc.length; i++) {
    const right = byColDesc[i]
    for (let j = i + 1; j < byColDesc.length; j++) {
      const left = byColDesc[j]
      if (!left.leftSide || left.col >= right.col) continue
      const minDx = slopeMinDx(left, right)
      if (left.x > right.x - minDx) left.x = right.x - minDx
    }
  }
  const byColAsc = [...allItems].sort((a, b) => a.col - b.col || a.y - b.y)
  for (let i = 0; i < byColAsc.length; i++) {
    const left = byColAsc[i]
    for (let j = i + 1; j < byColAsc.length; j++) {
      const right = byColAsc[j]
      if (right.leftSide || left.col >= right.col) continue
      const minDx = slopeMinDx(left, right)
      if (right.x < left.x + minDx) right.x = left.x + minDx
    }
  }
  for (const item of allItems) workX.set(item.id, item.x)

  const cardMinLeft = Array.from({ length: count }, () => new Array<number>(slices).fill(Infinity))
  const cardMaxRight = Array.from({ length: count }, () => new Array<number>(slices).fill(-Infinity))
  for (let i = 0; i < count; i++) {
    for (const p of cols[i].works) {
      const x = workX.get(p.work.id) ?? p.x
      const [k0, k1] = sliceRange(p.y, ys, cardHeight)
      for (let k = k0; k <= k1; k++) {
        if (x - pad < cardMinLeft[i][k]) cardMinLeft[i][k] = x - pad
        if (x + cardWidth + pad > cardMaxRight[i][k]) cardMaxRight[i][k] = x + cardWidth + pad
      }
    }
  }

  const edges = buildTautEdges(ys, count, Math.floor(count / 2), cardMinLeft, cardMaxRight)
  const colBounds = cols.map((_, i) => {
    const leftXs = edges[i]
    const rightXs = edges[i + 1]
    return { leftXs, rightXs, minLeft: Math.min(...leftXs), maxRight: Math.max(...rightXs) }
  })

  const lanes: Lane[] = layout.lanes.map((lane) => {
    const bound = colBounds[colIndexByLane.get(lane.id)!]
    return { ...lane, x: bound.minLeft, width: bound.maxRight - bound.minLeft, leftXs: bound.leftXs, rightXs: bound.rightXs }
  })

  const bands: Band[] = layout.bands.map((band) => {
    const matching = lanes.filter((lane) => lane.group === band.id)
    if (!matching.length) return band
    const first = matching[0]
    const last = matching.at(-1)!
    const minLeft = Math.min(...first.leftXs)
    const maxRight = Math.max(...last.rightXs)
    return { ...band, x: minLeft, width: maxRight - minLeft, leftXs: first.leftXs, rightXs: last.rightXs }
  })

  const works = layout.works.map((p) => ({ ...p, x: workX.get(p.work.id) ?? p.x }))
  const minX = lanes.length ? Math.min(...lanes.map((l) => l.x)) : layout.minX
  const maxX = lanes.length ? Math.max(...lanes.map((l) => l.x + l.width)) : layout.maxX
  return { ...layout, lanes, bands, works, minX, maxX }
}
