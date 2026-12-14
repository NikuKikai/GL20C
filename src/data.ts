import { parse } from 'smol-toml'
import raw from '../data/catalog.toml?raw'
import type { Catalog, Work } from './types'

const decadeFiles = import.meta.glob<string>('../data/works/*.toml', { eager: true, query: '?raw', import: 'default' })
const works = Object.values(decadeFiles).flatMap((text) => (parse(text).works || []) as unknown as Work[]).sort((a, b) => a.id.localeCompare(b.id))
export const sourceCatalog = { ...parse(raw), works } as unknown as Catalog
export function timelineCatalog(data: Catalog): Catalog {
  return { ...data, works: data.works.map((work) => ({ ...work, start: work.debut?.release_date.slice(0, 7) || work.start, date_basis: work.debut?.release_date ? 'release' : work.date_basis })).filter((work) => !work.start || Number(work.start.slice(0, 4)) <= 2000) }
}
export const catalog = timelineCatalog(sourceCatalog)
const knownYears = catalog.works.map((w) => w.start.slice(0, 4)).filter(Boolean).sort()
export const catalogRange = { start: knownYears[0] || '—', end: knownYears.at(-1) || '—' }

export function validateCatalog(data: Catalog) {
  const ids = new Set<string>()
  const magazines = new Set(data.magazines.map((m) => m.id))
  const groups = new Set(data.groups.map((g) => g.id))
  for (const magazine of data.magazines) {
    if (!groups.has(magazine.group)) throw new Error(`Unknown group: ${magazine.group}`)
  }
  for (const work of data.works) {
    if (ids.has(work.id)) throw new Error(`Duplicate work ID: ${work.id}`)
    ids.add(work.id)
    if (!magazines.has(work.magazine)) throw new Error(`Unknown magazine: ${work.magazine}`)
    for (const link of work.links) {
      if (!['shop', 'review', 'reference'].includes(link.category) || !link.label?.trim()) throw new Error(`Invalid related link in ${work.id}`)
      try {
        if (!['http:', 'https:'].includes(new URL(link.url).protocol)) throw new Error()
      } catch { throw new Error(`Invalid related URL in ${work.id}`) }
    }
    for (const date of [work.start, work.end, ...work.chapters.map((c) => c.date)]) {
      if (date && !/^\d{4}(?:-(?:0[1-9]|1[0-2]))?$/.test(date)) throw new Error(`Invalid date in ${work.id}: ${date}`)
    }
    for (const date of [work.debut?.release_date, work.debut?.issue_date, ...work.chapters.map((c) => c.release_date)]) {
      if (date && !/^\d{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01]))?)?$/.test(date)) throw new Error(`Invalid publication date in ${work.id}: ${date}`)
      if (date?.length === 10 && new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) !== date) throw new Error(`Invalid calendar date in ${work.id}: ${date}`)
    }
    if (work.debut?.status === 'release_confirmed' && (!work.debut.release_date || !work.debut.sources.length)) throw new Error(`Release evidence missing in ${work.id}`)
  }
}
validateCatalog(sourceCatalog)

export const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
export const formatDate = (date: string) => date ? date.replace('-', '.') : '年代不明'
export const flag = (value: string) => value.trim().replace('？', '?').toUpperCase()

export const relationshipGroups = [
  { id: 'main', label: '恋爱 · 主角', color: '#b54472' },
  { id: 'support', label: '恋爱 · 非主角', color: '#b57724' },
  { id: 'romance', label: '恋爱 · 主役待确认', color: '#8b60a8' },
  { id: 'ambiguous', label: '恋爱 △', color: '#277b6e' },
  { id: 'no', label: '恋爱 ×', color: '#427ba3' },
  { id: 'unknown', label: '待确认', color: '#687db0' },
]

export function relationship(work: Pick<Work, 'romance' | 'protagonist'>) {
  const romance = flag(work.romance)
  const main = flag(work.protagonist)
  if (romance === 'O') return main === 'O' ? 'main' : main === 'X' ? 'support' : 'romance'
  if (romance === '△') return 'ambiguous'
  if (romance === 'X') return 'no'
  return 'unknown'
}

export function chapterDates(work: Work) {
  // Once using release time, never mix unverified cover dates into the same highlights.
  const dates = work.chapters.map((chapter) => chapter.release_date?.slice(0, 7) || (work.date_basis === 'release' ? '' : chapter.date))
  return [...new Set([work.start, ...dates].filter(Boolean))]
}
