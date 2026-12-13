import type { Catalog, Dimension, Work } from './types'
import { catalog } from './data'
import { dimensionDefinition } from './dimensions'

export const CARD_WIDTH = 168
export const CARD_HEIGHT = 232
export const LANE_WIDTH = 216
export const EMPTY_LANE_WIDTH = 16
export const START_YEAR = 1957
export const END_YEAR = 2000
export const YEAR_HEIGHT = 264
export const SLICE_STEP = 88
export const AXIS_GAP = 0
export const SLOT_STEP = CARD_WIDTH - 12
export const COMPACT_SLOT_STEP = CARD_WIDTH - 36
export const COLLAPSED_DECADE_HEIGHT = 700
const LANE_PADDING = 18
const CARD_PAD_Y = 12
export const MAX_POLYLINE_SLOPE = 1.1
export function slopeLimit(colDiff: number) {
  return MAX_POLYLINE_SLOPE + 1.8 / Math.max(1, colDiff)
}
export interface LayoutOptions { cardScale?: number; yScale?: number }
export function catalogDecades(data: Catalog) {
  const years = data.works.flatMap((w) => [w.start, w.end, ...w.chapters.map((c) => c.date)]).filter(Boolean).map((date) => Number(date.slice(0, 4)))
  const first = Math.floor(Math.min(1950, ...years) / 10) * 10
  const last = Math.floor(Math.max(2000, ...years) / 10) * 10
  return Array.from({ length: (last - first) / 10 + 1 }, (_, index) => first + index * 10)
}
export const DECADES = catalogDecades(catalog)
export const UNKNOWN_HEIGHT = 550

export interface TimeSection { decade: number; startYear: number; years: number; y: number; height: number; collapsed: boolean }
export interface Lane { id: string; label: string; group: string; color: string; x: number; width: number; leftXs: number[]; rightXs: number[]; count: number; slots: number }
export interface Band { id: string; label: string; color: string; x: number; width: number; leftXs: number[]; rightXs: number[]; count: number; collapsed: boolean }
export interface PositionedWork { work: Work; x: number; y: number; anchorY: number; lane: string; color: string }

export function samplePolyline(ys: number[], xs: number[], y: number) {
  if (!ys.length) return 0
  if (y <= ys[0]) return xs[0]
  const last = ys.length - 1
  if (y >= ys[last]) return xs[last]
  let lo = 0
  let hi = last - 1
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1
    if (ys[mid] <= y) lo = mid
    else hi = mid - 1
  }
  const span = ys[lo + 1] - ys[lo]
  const t = span > 0 ? (y - ys[lo]) / span : 0
  return xs[lo] + (xs[lo + 1] - xs[lo]) * t
}

export function sliceRange(y: number, ys: number[], cardHeight = CARD_HEIGHT): [number, number] {
  const last = ys.length - 1
  if (last <= 0) return [0, 0]
  const top = y - CARD_PAD_Y
  const bottom = y + cardHeight + CARD_PAD_Y
  let lo = 0
  let hi = last
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1
    if (ys[mid] <= top + 1e-4) lo = mid
    else hi = mid - 1
  }
  const k0 = lo
  lo = k0
  hi = last
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (ys[mid] >= bottom - 1e-4) hi = mid
    else lo = mid + 1
  }
  return [k0, hi]
}

function buildSliceYs(height: number, rows: Map<string, number>, cardHeight: number) {
  const raw: number[] = [0, height]
  for (const y of rows.values()) {
    raw.push(Math.max(0, Math.min(height, y - CARD_PAD_Y)))
    raw.push(Math.max(0, Math.min(height, y + cardHeight + CARD_PAD_Y)))
  }
  raw.sort((a, b) => a - b)
  const ys: number[] = [raw[0]]
  for (let i = 1; i < raw.length; i++) {
    if (raw[i] - ys[ys.length - 1] > 0.5) ys.push(raw[i])
  }
  if (ys[ys.length - 1] < height) ys.push(height)
  return ys
}

interface TautVertex { k: number; x: number }

// Exact 1D funnel (taut string) inside [lo[k], hi[k]] to remove unnecessary bends/spikes.
// Build shared non-crossing column boundaries directly from card bounds and pull every
// boundary taut inside the true card-derived corridor [minEdge, maxEdge] (avoiding neighbor deadlock).
export function buildTautEdges(
  ys: number[],
  m: number,
  axisColIndex: number,
  cardMinLeft: number[][],
  cardMaxRight: number[][],
): number[][] {
  const sliceCount = ys.length
  const minEdge = Array.from({ length: m + 1 }, () => new Array<number>(sliceCount).fill(-Infinity))
  const maxEdge = Array.from({ length: m + 1 }, () => new Array<number>(sliceCount).fill(Infinity))

  for (let k = 0; k < sliceCount; k++) {
    for (let j = 1; j <= m; j++) {
      minEdge[j][k] = Math.max(minEdge[j - 1][k] + EMPTY_LANE_WIDTH, cardMaxRight[j - 1][k])
    }
    for (let j = m - 1; j >= 0; j--) {
      maxEdge[j][k] = Math.min(maxEdge[j + 1][k] - EMPTY_LANE_WIDTH, cardMinLeft[j][k])
    }
  }

  // Compute clean uniform EMPTY_LANE_WIDTH endpoint targets at y=0 and y=height
  // anchored directly to the active card(s) at the top/bottom row so edges stay vertical and uniform.
  const edgeAnchor = (kRef: number) => {
    for (let i = 0; i < m; i++) {
      if (Number.isFinite(cardMinLeft[i][kRef])) return cardMinLeft[i][kRef] - i * EMPTY_LANE_WIDTH
    }
    return -axisColIndex * EMPTY_LANE_WIDTH
  }
  const topAnchor = edgeAnchor(Math.min(1, sliceCount - 1))
  const bottomAnchor = edgeAnchor(Math.max(0, sliceCount - 2))

  const edges: number[][] = new Array(m + 1)

  // Left-to-right pass using already-taut edges[j - 1] on the left and true card upper bound maxEdge[j] on the right.
  for (let j = 0; j <= m; j++) {
    const lo = new Array<number>(sliceCount)
    const hi = new Array<number>(sliceCount)
    for (let k = 0; k < sliceCount; k++) {
      const l = Math.max(minEdge[j][k], j > 0 ? edges[j - 1][k] + EMPTY_LANE_WIDTH : -Infinity)
      const r = maxEdge[j][k]
      if (l > r) {
        const mid = (l + r) / 2
        lo[k] = mid
        hi[k] = mid
      } else {
        lo[k] = l
        hi[k] = r
      }
    }
    const kTop = Math.min(1, sliceCount - 1)
    const kBot = Math.max(0, sliceCount - 2)
    const startX = j > 0 ? Math.max(edges[j - 1][0] + EMPTY_LANE_WIDTH, cardMaxRight[j - 1][kTop]) : topAnchor
    const endX = j > 0 ? Math.max(edges[j - 1][sliceCount - 1] + EMPTY_LANE_WIDTH, cardMaxRight[j - 1][kBot]) : bottomAnchor
    edges[j] = pullTaut(ys, lo, hi, startX, endX)
  }

  // One symmetric right-to-left pass using already-taut edges[j + 1] on the right and true card lower bound minEdge[j] on the left.
  for (let j = m; j >= 0; j--) {
    const lo = new Array<number>(sliceCount)
    const hi = new Array<number>(sliceCount)
    for (let k = 0; k < sliceCount; k++) {
      const l = minEdge[j][k]
      const r = Math.min(maxEdge[j][k], j < m ? edges[j + 1][k] - EMPTY_LANE_WIDTH : Infinity)
      if (l > r) {
        const mid = (l + r) / 2
        lo[k] = mid
        hi[k] = mid
      } else {
        lo[k] = l
        hi[k] = r
      }
    }
    const startX = edges[j][0]
    const endX = edges[j][sliceCount - 1]
    edges[j] = pullTaut(ys, lo, hi, startX, endX)
  }

  return edges
}

export function pullTaut(ys: number[], lo: number[], hi: number[], startX: number, endX: number): number[] {
  const n = ys.length
  if (n <= 1) return n === 1 ? [Math.max(lo[0], Math.min(hi[0], startX))] : []
  const slope = (a: TautVertex, b: TautVertex) => (b.x - a.x) / (ys[b.k] - ys[a.k])
  const clamp = (v: number, k: number) => Math.max(lo[k], Math.min(hi[k], v))

  const path: TautVertex[] = [{ k: 0, x: clamp(startX, 0) }]
  let left: TautVertex[] = [path[0]]
  let right: TautVertex[] = [path[0]]
  const endPt: TautVertex = { k: n - 1, x: clamp(endX, n - 1) }

  for (let k = 1; k < n; k++) {
    const loPt: TautVertex = k === n - 1 ? endPt : { k, x: lo[k] }
    const hiPt: TautVertex = k === n - 1 ? endPt : { k, x: hi[k] }

    if (Number.isFinite(loPt.x)) {
      while (left.length >= 2 && slope(left[left.length - 2], left[left.length - 1]) <= slope(left[left.length - 1], loPt)) {
        left.pop()
      }
      if (right.length >= 2 && slope(right[0], right[1]) <= slope(right[0], loPt)) {
        const nextApex = right[1]
        path.push(nextApex)
        left = [nextApex]
        right = [nextApex]
        k = nextApex.k
        continue
      }
      left.push(loPt)
    }

    if (Number.isFinite(hiPt.x)) {
      while (right.length >= 2 && slope(right[right.length - 2], right[right.length - 1]) >= slope(right[right.length - 1], hiPt)) {
        right.pop()
      }
      if (left.length >= 2 && slope(left[0], left[1]) >= slope(left[0], hiPt)) {
        const nextApex = left[1]
        path.push(nextApex)
        left = [nextApex]
        right = [nextApex]
        k = nextApex.k
        continue
      }
      right.push(hiPt)
    }
  }
  if (path[path.length - 1].k !== n - 1) path.push(endPt)

  const out = new Array<number>(n)
  for (let p = 0; p < path.length - 1; p++) {
    const a = path[p]
    const b = path[p + 1]
    const dy = ys[b.k] - ys[a.k]
    for (let k = a.k; k <= b.k; k++) {
      out[k] = dy > 0 ? a.x + (b.x - a.x) * ((ys[k] - ys[a.k]) / dy) : a.x
    }
  }
  return out
}

export function timeSections(collapsed: ReadonlySet<number>, decades = DECADES, yearHeight = YEAR_HEIGHT, endYear = END_YEAR) {
  let y = 0
  return decades.map((decade): TimeSection => {
    const startYear = Math.max(decade, START_YEAR)
    const sectionEnd = Math.min(decade + 9, Math.max(endYear, decade))
    const years = Math.max(1, sectionEnd - startYear + 1)
    const height = collapsed.has(decade) ? COLLAPSED_DECADE_HEIGHT : yearHeight * years
    const section = { decade, startYear, years, y, height, collapsed: collapsed.has(decade) }
    y += height
    return section
  })
}

export function dateY(date: string, sections: TimeSection[], yearHeight = YEAR_HEIGHT) {
  if (!date) return sections.reduce((height, s) => height + s.height, 0) + 90
  const year = Number(date.slice(0, 4))
  const section = sections.find((s) => year >= s.decade && year < s.decade + 10)
  if (!section) throw new Error(`Date outside timeline: ${date}`)
  if (section.collapsed) return section.y + 82
  // Year-only dates stay at the labeled year boundary, without claiming January precision.
  const monthOffset = date.length > 4 ? (Number(date.slice(5, 7)) - 1) / 12 : 0
  return section.y + (Math.max(year, section.startYear) - section.startYear + monthOffset) * yearHeight + 74
}

function sharedRows(works: Work[], sections: TimeSection[], collapsed: ReadonlySet<number>, height: number, cardWidth: number, cardHeight: number, yearHeight: number) {
  const n = works.length
  const magIds = [...new Set(works.map((w) => w.magazine))].sort()
  const magIndex = new Map(magIds.map((id, i) => [id, i]))
  const axisCol = Math.floor(magIds.length / 2)
  const pad = Math.max(10, Math.round(LANE_PADDING * (cardWidth / CARD_WIDTH)))

  const anchorY = new Array<number>(n)
  const y = new Array<number>(n)
  const x = new Array<number>(n)
  const col = new Array<number>(n)
  const minY = new Array<number>(n)
  const maxY = new Array<number>(n)
  const inCollapsed = new Array<boolean>(n)

  const collapsedCounts = new Map<string, number>()
  for (let i = 0; i < n; i++) {
    const work = works[i]
    const ay = dateY(work.start, sections, yearHeight)
    const c = magIndex.get(work.magazine) ?? 0
    anchorY[i] = ay
    col[i] = c
    x[i] = (c - axisCol) * (EMPTY_LANE_WIDTH + 18)
    const year = work.start ? Number(work.start.slice(0, 4)) : -1
    const section = sections.find((s) => year >= s.decade && year < s.decade + 10)
    if (section?.collapsed) {
      inCollapsed[i] = true
      const key = `${work.magazine}:${section.decade}`
      const idx = collapsedCounts.get(key) ?? 0
      collapsedCounts.set(key, idx + 1)
      minY[i] = section.y + 4
      maxY[i] = Math.max(minY[i], section.y + section.height - cardHeight - 4)
      y[i] = Math.max(minY[i], Math.min(maxY[i], section.y + 24 + (idx % 3) * Math.max(40, cardHeight - 44)))
    } else {
      inCollapsed[i] = false
      const maxOffset = Math.max(60, Math.round(140 * (yearHeight / YEAR_HEIGHT)))
      minY[i] = Math.max(16, ay - maxOffset)
      maxY[i] = Math.min(height - cardHeight - 16, ay + maxOffset)
      y[i] = Math.max(minY[i], Math.min(maxY[i], ay))
    }
  }

  const byCol = new Map<number, number[]>()
  for (let i = 0; i < n; i++) {
    const list = byCol.get(col[i]) ?? []
    list.push(i)
    byCol.set(col[i], list)
  }

  const fx = new Array<number>(n)
  const fy = new Array<number>(n)
  for (let iter = 0; iter < 45; iter++) {
    fx.fill(0)
    fy.fill(0)
    for (let i = 0; i < n; i++) {
      fx[i] += 0.03 * (-x[i])
      if (!inCollapsed[i]) fy[i] += 0.22 * (anchorY[i] - y[i])
    }
    for (const members of byCol.values()) {
      if (members.length < 2) continue
      members.sort((a, b) => y[a] - y[b] || a - b)
      for (let k = 0; k < members.length; k++) {
        const cur = members[k]
        if (k > 0 && k < members.length - 1) {
          const prev = members[k - 1]
          const next = members[k + 1]
          const span = y[next] - y[prev]
          const t = span > 1 ? (y[cur] - y[prev]) / span : 0.5
          const lineX = x[prev] + (x[next] - x[prev]) * t
          fx[cur] += 0.22 * (lineX - x[cur])
        }
        if (k + 1 < members.length) {
          const next = members[k + 1]
          const dx = x[next] - x[cur]
          fx[cur] += 0.06 * dx
          fx[next] -= 0.06 * dx
        }
      }
    }
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const dyRaw = y[j] - y[i]
        if (Math.abs(dyRaw) >= cardHeight + 28) continue
        const a = col[i] <= col[j] ? i : j
        const b = a === i ? j : i
        const colDiff = col[b] - col[a]
        const rx = colDiff === 0
          ? cardWidth + 12
          : cardWidth + pad * 2 + (colDiff - 1) * EMPTY_LANE_WIDTH
        const ry = colDiff === 0 ? cardHeight + 16 : cardHeight + 24
        const dx = x[b] - x[a]
        const dy = y[b] - y[a]
        if (colDiff > 0 && dx <= 0) {
          const pushX = (rx - dx) * 0.45
          fx[a] -= pushX
          fx[b] += pushX
          const signY = Math.abs(dy) > 1 ? Math.sign(dy) : (a < b ? 1 : -1)
          if (!inCollapsed[a]) fy[a] -= signY * 10
          if (!inCollapsed[b]) fy[b] += signY * 10
          continue
        }
        const u = colDiff === 0 ? Math.abs(dx) / rx : dx / rx
        const v = Math.abs(dy) / ry
        const dist = Math.hypot(u, v)
        if (dist >= 1) continue
        const overlap = 1 - dist
        const nx = dist > 1e-4 ? u / dist : (colDiff > 0 ? 1 : 0.7)
        const ny = dist > 1e-4 ? v / dist : 0.7
        const signX = colDiff > 0 ? 1 : (Math.abs(dx) > 1 ? Math.sign(dx) : (a < b ? 1 : -1))
        const signY = Math.abs(dy) > 1 ? Math.sign(dy) : (a < b ? 1 : -1)
        const pushX = nx * overlap * rx * 0.35 * signX
        const pushY = ny * overlap * ry * 0.25 * signY
        fx[a] -= pushX
        fx[b] += pushX
        if (!inCollapsed[a]) fy[a] -= pushY
        if (!inCollapsed[b]) fy[b] += pushY
      }
    }
    for (let i = 0; i < n; i++) {
      x[i] += Math.max(-60, Math.min(60, fx[i]))
      if (!inCollapsed[i]) y[i] = Math.max(minY[i], Math.min(maxY[i], y[i] + Math.max(-35, Math.min(35, fy[i]))))
    }
  }

  // Ensure collapsed decades keep separated rows even if works shared a magazine.
  const rows = new Map<string, number>()
  for (let i = 0; i < n; i++) rows.set(works[i].id, y[i])
  void collapsed
  return rows
}

interface ColWork {
  work: Work
  index: number
  y: number
  slot: number
  k0: number
  k1: number
}

interface VisualCol {
  key: string
  group: string
  collapsed: boolean
  members: { id: string; label: string; group: string; color: string }[]
  works: ColWork[]
  slots: number
  leftXs: number[]
  rightXs: number[]
}

export function buildLayout(data: Catalog, dimension: Dimension, collapsedGroups: ReadonlySet<string>, collapsedDecades: ReadonlySet<number>, options?: LayoutOptions) {
  const cardScale = options?.cardScale ?? 1
  const yScale = options?.yScale ?? 1
  const cardWidth = CARD_WIDTH * cardScale
  const cardHeight = CARD_HEIGHT * cardScale
  const yearHeight = YEAR_HEIGHT * yScale
  const pad = Math.max(10, Math.round(LANE_PADDING * cardScale))
  const slotStep = cardWidth - 12 * cardScale
  const compactSlotStep = cardWidth - 36 * cardScale
  const decades = catalogDecades(data)
  const dataMaxYear = Math.max(END_YEAR, ...data.works.map((w) => w.start ? Number(w.start.slice(0, 4)) : END_YEAR))
  const sections = timeSections(collapsedDecades, decades, yearHeight, dataMaxYear)
  const height = sections.reduce((sum, s) => sum + s.height, 0) + Math.max(UNKNOWN_HEIGHT, Math.round(UNKNOWN_HEIGHT * yScale))
  const ordered = [...data.works].sort((a, b) => a.start.localeCompare(b.start) || a.id.localeCompare(b.id))
  const indexById = new Map(ordered.map((w, i) => [w.id, i]))
  const rows = sharedRows(ordered, sections, collapsedDecades, height, cardWidth, cardHeight, yearHeight)
  const ys = buildSliceYs(height, rows, cardHeight)
  const sliceCount = ys.length
  const definition = dimensionDefinition(dimension)
  const groups = definition.groups(data)
  const seeds = definition.columns(data)
  const laneFor = definition.columnFor
  const assignments = new Map<string, number>()
  const membersByLane = new Map(seeds.map((lane) => [lane.id, ordered.filter((w) => laneFor(w) === lane.id)]))

  const pack = (members: Work[]) => {
    const ends: number[] = []
    for (const work of [...members].sort((a, b) => rows.get(a.id)! - rows.get(b.id)! || a.id.localeCompare(b.id))) {
      const y = rows.get(work.id)!
      let slot = ends.findIndex((end) => end <= y)
      if (slot < 0) slot = ends.length
      ends[slot] = y + cardHeight - 32 * cardScale
      assignments.set(work.id, slot)
    }
    return Math.max(1, ends.length)
  }

  const cols: VisualCol[] = []
  for (const group of groups) {
    const members = seeds.filter((lane) => lane.group === group.id).map((m) => ({ ...m, color: group.color }))
    const collapsed = collapsedGroups.has(group.id)
    if (collapsed) {
      const groupWorks = ordered.filter((w) => members.some((m) => m.id === laneFor(w)))
      const slots = pack(groupWorks)
      cols.push({
        key: `group:${group.id}`,
        group: group.id,
        collapsed: true,
        members,
        slots,
        works: groupWorks.map((work) => {
          const y = rows.get(work.id)!
          const [k0, k1] = sliceRange(y, ys, cardHeight)
          return { work, index: indexById.get(work.id)!, y, slot: assignments.get(work.id)!, k0, k1 }
        }),
        leftXs: new Array<number>(sliceCount).fill(0),
        rightXs: new Array<number>(sliceCount).fill(0),
      })
    } else {
      for (const member of members) {
        const laneWorks = membersByLane.get(member.id)!
        const slots = pack(laneWorks)
        cols.push({
          key: member.id,
          group: group.id,
          collapsed: false,
          members: [member],
          slots,
          works: laneWorks.map((work) => {
            const y = rows.get(work.id)!
            const [k0, k1] = sliceRange(y, ys, cardHeight)
            return { work, index: indexById.get(work.id)!, y, slot: assignments.get(work.id)!, k0, k1 }
          }),
          leftXs: new Array<number>(sliceCount).fill(0),
          rightXs: new Array<number>(sliceCount).fill(0),
        })
      }
    }
  }

  const m = cols.length
  const axisColIndex = Math.max(0, cols.findIndex((c) => c.members.some((m) => m.id === definition.axisBefore)))
  const centerCol = cols[axisColIndex]
  const straddlingCollapsed = Boolean(centerCol && centerCol.collapsed && centerCol.slots > 1)

  // Stage 2: X-axis force relaxation with center attraction, same-column straightening,
  // elliptical repulsion with inter-column ribbon spacing, and exact hard separation.
  interface RelaxNode {
    work: Work
    col: number
    y: number
    k0: number
    k1: number
    slot: number
    step: number
    x: number
    targetX: number
  }
  const nodes: RelaxNode[] = []
  const nodesByCol: RelaxNode[][] = Array.from({ length: m }, () => [])
  for (let c = 0; c < m; c++) {
    const col = cols[c]
    const step = col.collapsed ? compactSlotStep : slotStep
    const sorted = [...col.works].sort((a, b) => a.y - b.y || a.slot - b.slot || a.work.id.localeCompare(b.work.id))
    for (const item of sorted) {
      const targetX = c === axisColIndex && straddlingCollapsed
        ? (item.slot - (col.slots - 1) / 2) * step - cardWidth / 2
        : -cardWidth / 2
      const initX = (c - axisColIndex) * EMPTY_LANE_WIDTH + item.slot * step - cardWidth / 2
      const node: RelaxNode = { work: item.work, col: c, y: item.y, k0: item.k0, k1: item.k1, slot: item.slot, step, x: initX, targetX }
      nodes.push(node)
      nodesByCol[c].push(node)
    }
  }

  const sameColClearY = cardHeight - 30 * cardScale
  const slopeMinDx = (left: RelaxNode, right: RelaxNode) => {
    const vGap = Math.max(0, left.y - (right.y + cardHeight + 2 * CARD_PAD_Y), right.y - (left.y + cardHeight + 2 * CARD_PAD_Y))
    const colDiff = right.col - left.col
    const baseMinDx = cardWidth + pad * 2 + (colDiff - 1) * EMPTY_LANE_WIDTH
    return baseMinDx - slopeLimit(colDiff) * vGap
  }
  const projectHard = () => {
    let maxGap = 0
    for (let i = 0; i < nodes.length; i++) {
      const a0 = nodes[i]
      for (let j = i + 1; j < nodes.length; j++) {
        const b0 = nodes[j]
        if (a0.col === b0.col) {
          if (Math.abs(a0.y - b0.y) >= sameColClearY) continue
          const left = a0.slot < b0.slot || (a0.slot === b0.slot && a0.work.id < b0.work.id) ? a0 : b0
          const right = left === a0 ? b0 : a0
          const gap = left.step - (right.x - left.x)
          if (gap > 0) {
            if (gap > maxGap) maxGap = gap
            left.x -= gap / 2
            right.x += gap / 2
          }
        } else {
          const left = a0.col < b0.col ? a0 : b0
          const right = left === a0 ? b0 : a0
          const minDx = slopeMinDx(left, right)
          const gap = minDx - (right.x - left.x)
          if (gap > 0) {
            if (gap > maxGap) maxGap = gap
            left.x -= gap / 2
            right.x += gap / 2
          }
        }
      }
    }
    return maxGap
  }

  const fx = new Array<number>(nodes.length)
  for (let iter = 0; iter < 55; iter++) {
    fx.fill(0)
    const damping = iter < 35 ? 1 : 1 - (iter - 35) / 25
    for (let i = 0; i < nodes.length; i++) {
      fx[i] += 0.14 * (nodes[i].targetX - nodes[i].x)
    }
    for (let c = 0; c < m; c++) {
      const list = nodesByCol[c]
      if (list.length < 2) continue
      for (let k = 0; k < list.length; k++) {
        const cur = list[k]
        const curIdx = nodes.indexOf(cur)
        if (k > 0 && k < list.length - 1) {
          const prev = list[k - 1]
          const next = list[k + 1]
          const span = next.y - prev.y
          const t = span > 1 ? (cur.y - prev.y) / span : 0.5
          const lineX = prev.x + (next.x - prev.x) * t
          fx[curIdx] += 0.22 * (lineX - cur.x)
        }
        if (k + 1 < list.length) {
          const next = list[k + 1]
          const nextIdx = nodes.indexOf(next)
          const dx = next.x - cur.x
          fx[curIdx] += 0.03 * dx
          fx[nextIdx] -= 0.03 * dx
        }
      }
    }
    for (let i = 0; i < nodes.length; i++) {
      const a0 = nodes[i]
      for (let j = i + 1; j < nodes.length; j++) {
        const b0 = nodes[j]
        if (a0.col === b0.col) continue
        const leftIdx = a0.col < b0.col ? i : j
        const rightIdx = leftIdx === i ? j : i
        const left = nodes[leftIdx]
        const right = nodes[rightIdx]
        const minDx = slopeMinDx(left, right)
        const dx = right.x - left.x
        if (dx < minDx) {
          const push = (minDx - dx) * 0.35
          fx[leftIdx] -= push
          fx[rightIdx] += push
        }
      }
    }
    for (let i = 0; i < nodes.length; i++) {
      nodes[i].x += Math.max(-50, Math.min(50, fx[i])) * damping
    }
    projectHard()
  }
  for (let pass = 0; pass < 40; pass++) {
    if (projectHard() < 1e-4) break
  }
  // Exact topological pass in (col, slot, id) order guarantees zero residual constraint violation.
  const topo = [...nodes].sort((a, b) => a.col - b.col || a.slot - b.slot || a.work.id.localeCompare(b.work.id))
  for (let i = 0; i < topo.length; i++) {
    const left = topo[i]
    for (let j = i + 1; j < topo.length; j++) {
      const right = topo[j]
      if (left.col === right.col) {
        if (Math.abs(left.y - right.y) < sameColClearY && right.x < left.x + left.step) {
          right.x = left.x + left.step
        }
      } else {
        const minDx = slopeMinDx(left, right)
        if (right.x < left.x + minDx) right.x = left.x + minDx
      }
    }
  }

  // Center around x = 0 while preserving folded-group straddling.
  if (nodes.length > 0) {
    let shift = 0
    if (straddlingCollapsed) {
      const centerNodes = nodesByCol[axisColIndex]
      if (centerNodes.length > 0) {
        const minC = Math.min(...centerNodes.map((n) => n.x))
        const maxC = Math.max(...centerNodes.map((n) => n.x + cardWidth))
        shift = -(minC + maxC) / 2
      }
    } else {
      const leftNodes = nodes.filter((n) => n.col < axisColIndex)
      const rightNodes = nodes.filter((n) => n.col >= axisColIndex)
      const leftAvg = leftNodes.length ? leftNodes.reduce((s, n) => s + n.x + cardWidth, 0) / leftNodes.length : 0
      const rightAvg = rightNodes.length ? rightNodes.reduce((s, n) => s + n.x, 0) / rightNodes.length : 0
      shift = -(leftAvg + rightAvg) / 2
    }
    for (const node of nodes) node.x += shift
  }

  const workX = new Map<string, number>(nodes.map((node) => [node.work.id, node.x]))

  // Stage 3: Build column-dividing polylines from settled cards and pull every boundary taut.
  if (m > 0) {
    const cardMinLeft = Array.from({ length: m }, () => new Array<number>(sliceCount).fill(Infinity))
    const cardMaxRight = Array.from({ length: m }, () => new Array<number>(sliceCount).fill(-Infinity))
    for (const node of nodes) {
      for (let k = node.k0; k <= node.k1; k++) {
        if (node.x - pad < cardMinLeft[node.col][k]) cardMinLeft[node.col][k] = node.x - pad
        if (node.x + cardWidth + pad > cardMaxRight[node.col][k]) cardMaxRight[node.col][k] = node.x + cardWidth + pad
      }
    }
    const edges = buildTautEdges(ys, m, axisColIndex, cardMinLeft, cardMaxRight)
    for (let i = 0; i < m; i++) {
      cols[i].leftXs = edges[i]
      cols[i].rightXs = edges[i + 1]
    }
  }

  const lanes: Lane[] = []
  for (const col of cols) {
    const minLeft = Math.min(...col.leftXs)
    const maxRight = Math.max(...col.rightXs)
    for (const member of col.members) {
      lanes.push({
        ...member,
        x: minLeft,
        width: maxRight - minLeft,
        leftXs: col.leftXs,
        rightXs: col.rightXs,
        count: membersByLane.get(member.id)!.length,
        slots: col.slots,
      })
    }
  }

  const bands: Band[] = groups.map((group) => {
    const groupLanes = lanes.filter((l) => l.group === group.id)
    const first = groupLanes[0]
    const last = groupLanes.at(-1)!
    const leftXs = first ? first.leftXs : new Array<number>(sliceCount).fill(0)
    const rightXs = last ? last.rightXs : new Array<number>(sliceCount).fill(0)
    const minLeft = Math.min(...leftXs)
    const maxRight = Math.max(...rightXs)
    return {
      ...group,
      x: minLeft,
      width: maxRight - minLeft,
      leftXs,
      rightXs,
      collapsed: collapsedGroups.has(group.id),
      count: groupLanes.reduce((sum, l) => sum + l.count, 0),
    }
  })

  const laneById = new Map(lanes.map((l) => [l.id, l]))
  const positioned: PositionedWork[] = ordered.map((work) => {
    const lane = laneById.get(laneFor(work))!
    return { work, x: workX.get(work.id)!, y: rows.get(work.id)!, anchorY: dateY(work.start, sections, yearHeight), lane: lane.id, color: lane.color }
  })

  const minX = lanes.length ? Math.min(...lanes.map((l) => l.x)) : -400
  const maxX = lanes.length ? Math.max(...lanes.map((l) => l.x + l.width)) : 400
  return { sections, ys, lanes, bands, works: positioned, height, minX, maxX, cardWidth, cardHeight, yearHeight, cardScale, yScale }
}

export type Layout = ReturnType<typeof buildLayout>
