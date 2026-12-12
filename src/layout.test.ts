import { describe, expect, it } from 'vitest'
import { catalog, chapterDates, relationship, sourceCatalog, validateCatalog } from './data'
import { buildLayout, CARD_HEIGHT, CARD_WIDTH, COLLAPSED_DECADE_HEIGHT, dateY, LANE_WIDTH, timeSections, YEAR_HEIGHT } from './layout'
import { scaleAt } from './useCanvas'
import { dimensions } from './dimensions'

describe('source integrity', () => {
  it('imports every source row and preserves unknown dates', () => {
    expect(sourceCatalog.works).toHaveLength(113)
    expect(catalog.works).toHaveLength(109)
    expect(catalog.works.every((w) => !w.start || Number(w.start.slice(0, 4)) <= 2000)).toBe(true)
    expect(catalog.works.filter((w) => !w.start)).toHaveLength(5)
    expect(() => validateCatalog(catalog)).not.toThrow()
  })
  it('never treats a weekly issue number as a month', () => {
    const work = catalog.works.find((w) => w.title === 'ふたりぼっち')!
    expect(work.issue_start).toBe('23')
    expect(work.start).toBe('1971')
  })
  it('preserves all explicitly recorded monthly chapter dates', () => {
    const moonlight = catalog.works.find((w) => w.title === 'Moonlight Flowers 月下美人')!
    expect(chapterDates(moonlight)).toEqual(['1989-11', '1989-12', '1990-01'])
    const slow = sourceCatalog.works.find((w) => w.title === 'スロウ')!
    expect(chapterDates(slow)).toEqual(['2007-09', '2007-10', '2007-11', '2007-12'])
    const juliet = catalog.works.find((w) => w.title === 'わがままジュリエット')!
    expect(juliet.chapters).toHaveLength(8)
    expect(juliet.chapters.some((c) => c.date === '1994-05')).toBe(false)
  })
  it('keeps missing and uncertain relationship marks unknown', () => {
    expect(relationship({ romance: '', protagonist: 'O' })).toBe('unknown')
    expect(relationship({ romance: '？', protagonist: 'O' })).toBe('unknown')
    expect(relationship({ romance: 'O', protagonist: 'X' })).toBe('support')
    expect(relationship({ romance: '△', protagonist: 'O' })).toBe('ambiguous')
  })
})

describe('timeline geometry', () => {
  it('expands busy magazine columns and gives simultaneous works different horizontal slots', () => {
    const layout = buildLayout(catalog, 'magazine', new Set(), new Set())
    const crowded = layout.lanes.filter((lane) => lane.slots > 1)
    expect(crowded.length).toBeGreaterThan(0)
    for (const lane of crowded) {
      expect(lane.width).toBeGreaterThan(LANE_WIDTH)
      expect(new Set(layout.works.filter((p) => p.lane === lane.id).map((p) => p.x)).size).toBeGreaterThan(1)
    }
  })
  it('keeps cards inside their magazine bounds with only limited overlap', () => {
    const layout = buildLayout(catalog, 'magazine', new Set(), new Set())
    for (const lane of layout.lanes) {
      const works = layout.works.filter((p) => p.lane === lane.id)
      for (const p of works) {
        expect(p.x).toBeGreaterThanOrEqual(lane.x + 8)
        expect(p.x + CARD_WIDTH).toBeLessThanOrEqual(lane.x + lane.width - 8)
      }
      for (let i = 0; i < works.length; i++) for (let j = i + 1; j < works.length; j++) {
        const overlapX = CARD_WIDTH - Math.abs(works[i].x - works[j].x)
        const overlapY = CARD_HEIGHT - Math.abs(works[i].y - works[j].y)
        expect(Math.min(overlapX, overlapY)).toBeLessThanOrEqual(32)
      }
    }
  })
  it('packs folded decades into separated rows inside the shorter section', () => {
    const normal = buildLayout(catalog, 'magazine', new Set(), new Set())
    const folded = buildLayout(catalog, 'magazine', new Set(), new Set([1970, 1990]))
    expect(folded.height).toBeLessThan(normal.height)
    for (const section of folded.sections.filter((s) => s.collapsed)) {
      const members = folded.works.filter((p) => p.work.start && Number(p.work.start.slice(0, 4)) >= section.decade && Number(p.work.start.slice(0, 4)) < section.decade + 10)
      for (const p of members) {
        expect(p.y).toBeGreaterThanOrEqual(section.y)
        expect(p.y + CARD_HEIGHT).toBeLessThanOrEqual(section.y + section.height)
      }
      expect(new Set(members.map((p) => p.y)).size).toBeGreaterThan(1)
    }
  })
  it('keeps folded groups spaced with cards on both sides of an internal axis', () => {
    for (const foldedDecades of [new Set<number>(), new Set([1970, 1990])]) {
      const layout = buildLayout(catalog, 'magazine', new Set(['shojo', 'unknown']), foldedDecades)
      const members = layout.works.filter((p) => catalog.magazines.find((m) => m.id === p.lane)?.group === 'shojo')
      expect(members.some((p) => p.x + CARD_WIDTH < 0)).toBe(true)
      expect(members.some((p) => p.x > 0)).toBe(true)
      for (let i = 0; i < members.length; i++) for (let j = i + 1; j < members.length; j++) {
        const overlapX = CARD_WIDTH - Math.abs(members[i].x - members[j].x)
        const overlapY = CARD_HEIGHT - Math.abs(members[i].y - members[j].y)
        expect(Math.min(overlapX, overlapY)).toBeLessThanOrEqual(48)
      }
    }
  })
  it('spaces months proportionally and compresses collapsed decades', () => {
    const sections = timeSections(new Set())
    expect(dateY('1989-12', sections) - dateY('1989-11', sections)).toBeCloseTo(YEAR_HEIGHT / 12)
    const collapsed = timeSections(new Set([1970]))
    expect(dateY('1980', sections) - dateY('1980', collapsed)).toBe(10 * YEAR_HEIGHT - COLLAPSED_DECADE_HEIGHT)
    expect(dateY('1970', collapsed)).toBe(dateY('1979-12', collapsed))
    expect(dateY('', sections)).toBeGreaterThan(dateY('2009-12', sections))
  })
  it('keeps every card and its true time anchor across dimensions and collapses', () => {
    const normal = buildLayout(catalog, 'magazine', new Set(), new Set())
    const variants = [buildLayout(catalog, 'relationship', new Set(), new Set()), buildLayout(catalog, 'magazine', new Set(['shojo', 'unknown']), new Set([1970, 1990]))]
    for (const layout of variants) {
      expect(new Set(layout.works.map((p) => p.work.id)).size).toBe(109)
      for (const p of layout.works) {
        expect(Number.isFinite(p.x + p.y)).toBe(true)
        expect(p.anchorY).toBe(dateY(p.work.start, layout.sections))
      }
    }
    expect(variants[0].works.map((p) => p.anchorY)).toEqual(normal.works.map((p) => p.anchorY))
    const grouped = variants[1].lanes.filter((l) => l.group === 'shojo')
    expect(new Set(grouped.map((l) => l.x)).size).toBe(1)
    expect(buildLayout(catalog, 'magazine', new Set(), new Set())).toEqual(normal)
  })
  it('preserves the world point under the pinch/zoom center', () => {
    const camera = { x: 400, y: -300, zoom: 0.8 }
    const point = { x: 220, y: 120 }
    const next = scaleAt(camera, 1.2, point)
    expect((point.x - next.x) / next.zoom).toBeCloseTo((point.x - camera.x) / camera.zoom)
    expect((point.y - next.y) / next.zoom).toBeCloseTo((point.y - camera.y) / camera.zoom)
    expect(scaleAt(camera, 99, point).zoom).toBe(1.65)
  })
  it('extends the timeline when new decades are added to the data', () => {
    const data = { ...catalog, works: [...catalog.works, { ...catalog.works[0], id: 'future', start: '2024-06' }] }
    const layout = buildLayout(data, 'magazine', new Set(), new Set())
    expect(layout.sections.at(-1)?.decade).toBe(2020)
    expect(layout.works.find((p) => p.work.id === 'future')?.anchorY).toBe(dateY('2024-06', layout.sections))
  })
  it('accepts a third registered dimension without changing the layout engine', () => {
    dimensions.push({ id: 'test-format', label: 'Format', icon: 'columns', axisBefore: 'long', groups: () => [{ id: 'format', label: 'Format', color: '#888888' }], columns: () => ['short', 'long'].map((id) => ({ id, label: id, group: 'format' })), columnFor: (work) => work.volumes === '短' ? 'short' : 'long' })
    try {
      const layout = buildLayout(catalog, 'test-format', new Set(), new Set())
      expect(layout.works).toHaveLength(109)
      expect(layout.lanes.find((l) => l.id === 'short')?.count).toBe(catalog.works.filter((w) => w.volumes === '短').length)
    } finally { dimensions.pop() }
  })
})
