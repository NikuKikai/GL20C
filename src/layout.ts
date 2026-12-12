import type { Catalog, Dimension, Work } from './types'
import { catalog } from './data'
import { dimensionDefinition } from './dimensions'

export const CARD_WIDTH = 168
export const CARD_HEIGHT = 232
export const LANE_WIDTH = 260
export const YEAR_HEIGHT = 264
export const AXIS_GAP = 126
export const SLOT_STEP = CARD_WIDTH - 12
export const COMPACT_SLOT_STEP = CARD_WIDTH - 36
export const COLLAPSED_DECADE_HEIGHT = 700
const LANE_PADDING = 28
const SLOT_JITTER = 12
export function catalogDecades(data: Catalog) {
  const years = data.works.flatMap((w) => [w.start, w.end, ...w.chapters.map((c) => c.date)]).filter(Boolean).map((date) => Number(date.slice(0, 4)))
  const first = Math.floor(Math.min(1950, ...years) / 10) * 10
  const last = Math.floor(Math.max(2000, ...years) / 10) * 10
  return Array.from({ length: (last - first) / 10 + 1 }, (_, index) => first + index * 10)
}
export const DECADES = catalogDecades(catalog)
export const UNKNOWN_HEIGHT = 550

export interface TimeSection { decade: number; y: number; height: number; collapsed: boolean }
export interface Lane { id: string; label: string; group: string; color: string; x: number; width: number; count: number; slots: number }
export interface Band { id: string; label: string; color: string; x: number; width: number; count: number; collapsed: boolean }
export interface PositionedWork { work: Work; x: number; y: number; anchorY: number; lane: string; color: string }

export function timeSections(collapsed: ReadonlySet<number>, decades = DECADES) {
  let y = 0
  return decades.map((decade): TimeSection => {
    const height = collapsed.has(decade) ? COLLAPSED_DECADE_HEIGHT : YEAR_HEIGHT * 10
    const section = { decade, y, height, collapsed: collapsed.has(decade) }
    y += height
    return section
  })
}

export function dateY(date: string, sections: TimeSection[]) {
  if (!date) return sections.reduce((height, s) => height + s.height, 0) + 90
  const year = Number(date.slice(0, 4))
  const section = sections.find((s) => year >= s.decade && year < s.decade + 10)
  if (!section) throw new Error(`Date outside timeline: ${date}`)
  if (section.collapsed) return section.y + 82
  // Year-only dates stay at the labeled year boundary, without claiming January precision.
  const monthOffset = date.length > 4 ? (Number(date.slice(5, 7)) - 1) / 12 : 0
  return section.y + (year - section.decade + monthOffset) * YEAR_HEIGHT + 74
}

function sharedRows(works: Work[], sections: TimeSection[], collapsed: ReadonlySet<number>) {
  const rows = new Map<string, number>()
  const previous = new Map<string, { y: number; anchorY: number }[]>()
  for (const work of works) {
    const anchorY = dateY(work.start, sections)
    const decade = Math.floor(Number(work.start.slice(0, 4)) / 10) * 10
    const siblings = previous.get(work.magazine) || []
    const offset = siblings.filter((p) => Math.abs(p.anchorY - anchorY) < CARD_HEIGHT + 20).length
    const delta = collapsed.has(decade)
      ? (siblings.filter((p) => p.anchorY === anchorY).length % 3) * (CARD_HEIGHT - 44)
      : [0, 58, -58, 116, -116, 174].find((d) => siblings.every((p) => Math.abs(p.y - anchorY - d) >= CARD_HEIGHT + 14)) ?? 35 * (offset % 5)
    rows.set(work.id, anchorY + delta)
    siblings.push({ y: anchorY + delta, anchorY })
    previous.set(work.magazine, siblings)
  }
  return rows
}

export function buildLayout(data: Catalog, dimension: Dimension, collapsedGroups: ReadonlySet<string>, collapsedDecades: ReadonlySet<number>) {
  const decades = catalogDecades(data)
  const sections = timeSections(collapsedDecades, decades)
  const ordered = [...data.works].sort((a, b) => a.start.localeCompare(b.start) || a.id.localeCompare(b.id))
  const rows = sharedRows(ordered, sections, collapsedDecades)
  const definition = dimensionDefinition(dimension)
  const groups = definition.groups(data)
  const seeds = definition.columns(data)
  const laneFor = definition.columnFor
  const assignments = new Map<string, number>()
  const slotCounts = new Map<string, number>()
  const membersByLane = new Map(seeds.map((lane) => [lane.id, ordered.filter((w) => laneFor(w) === lane.id)]))
  const pack = (members: Work[]) => {
    const ends: number[] = []
    for (const work of [...members].sort((a, b) => rows.get(a.id)! - rows.get(b.id)! || a.id.localeCompare(b.id))) {
      const y = rows.get(work.id)!
      let slot = ends.findIndex((end) => end <= y)
      if (slot < 0) slot = ends.length
      ends[slot] = y + CARD_HEIGHT - 32
      assignments.set(work.id, slot)
    }
    return Math.max(1, ends.length)
  }
  for (const group of groups) {
    const members = seeds.filter((lane) => lane.group === group.id)
    if (collapsedGroups.has(group.id)) {
      const slots = pack(ordered.filter((work) => members.some((lane) => lane.id === laneFor(work))))
      members.forEach((lane) => slotCounts.set(lane.id, slots))
    } else {
      members.forEach((lane) => slotCounts.set(lane.id, pack(membersByLane.get(lane.id)!)))
    }
  }
  const lanes: Lane[] = []
  const bands: Band[] = []
  let cursor = 0
  for (const group of groups) {
    const members = seeds.filter((lane) => lane.group === group.id)
    const collapsed = collapsedGroups.has(group.id)
    const start = cursor
    for (const member of members) {
      const slots = slotCounts.get(member.id)!
      const width = Math.max(LANE_WIDTH, LANE_PADDING * 2 + CARD_WIDTH + (slots - 1) * (collapsed ? COMPACT_SLOT_STEP : SLOT_STEP) + SLOT_JITTER)
      lanes.push({ ...member, x: cursor, width, slots, color: group.color, count: membersByLane.get(member.id)!.length })
      if (!collapsed) cursor += width
    }
    if (collapsed) cursor += lanes.at(-1)?.width ?? LANE_WIDTH
    bands.push({ ...group, x: start, width: cursor - start, collapsed, count: members.reduce((n, lane) => n + membersByLane.get(lane.id)!.length, 0) })
  }
  const axisLane = lanes.find((lane) => lane.id === definition.axisBefore)
  // A merged group still straddles the axis when the original axis was inside it.
  const compactAxis = axisLane && collapsedGroups.has(axisLane.group) && axisLane.slots > 1
  const axisAt = axisLane ? axisLane.x + (compactAxis
    ? (axisLane.width - (axisLane.slots - 1) * COMPACT_SLOT_STEP) / 2 + (Math.ceil(axisLane.slots / 2) - 0.5) * COMPACT_SLOT_STEP
    : 0) : cursor / 2
  const shiftX = (x: number) => x - axisAt + (x >= axisAt ? AXIS_GAP / 2 : -AXIS_GAP / 2)
  const rawLanes = new Map(lanes.map((lane) => [lane.id, { ...lane }]))
  lanes.forEach((lane) => {
    if (lane.x < axisAt && lane.x + lane.width > axisAt) lane.width += AXIS_GAP
    lane.x = shiftX(lane.x)
  })
  const splitBands = bands.flatMap((band): Band[] => band.x < axisAt && band.x + band.width > axisAt
    ? [{ ...band, x: shiftX(band.x), width: axisAt - band.x }, { ...band, x: AXIS_GAP / 2, width: band.x + band.width - axisAt }]
    : [{ ...band, x: shiftX(band.x) }])
  const positioned: PositionedWork[] = ordered.map((work, index) => {
    const lane = lanes.find((l) => l.id === laneFor(work))!
    const rawLane = rawLanes.get(lane.id)!
    const collapsed = collapsedGroups.has(lane.group)
    const slot = assignments.get(work.id)!
    const jitter = (index % 3) * SLOT_JITTER / 2
    const step = collapsed ? COMPACT_SLOT_STEP : SLOT_STEP
    const contentWidth = CARD_WIDTH + (lane.slots - 1) * step + SLOT_JITTER
    const rawX = rawLane.x + (rawLane.width - contentWidth) / 2 + slot * step + jitter
    const x = shiftX(rawX + CARD_WIDTH / 2) - CARD_WIDTH / 2
    return { work, x, y: rows.get(work.id)!, anchorY: dateY(work.start, sections), lane: lane.id, color: lane.color }
  })
  return { sections, lanes, bands: splitBands, works: positioned, height: sections.reduce((sum, s) => sum + s.height, 0) + UNKNOWN_HEIGHT, minX: Math.min(...lanes.map((l) => l.x)) - 80, maxX: Math.max(...lanes.map((l) => l.x + l.width)) + 80 }
}

export type Layout = ReturnType<typeof buildLayout>
