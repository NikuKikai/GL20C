import { afterEach, describe, expect, it } from 'vitest'
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve, sep } from 'node:path'
import { decadeFile, loadCatalog, saveCatalog } from './catalog.mjs'

const folders = []
afterEach(async () => {
  for (const folder of folders.splice(0)) {
    const target = resolve(folder)
    if (!target.startsWith(resolve(tmpdir()) + sep) || !target.includes('gl20c-catalog-')) throw new Error('Unsafe temporary cleanup path')
    await rm(target, { recursive: true, force: true })
  }
})

describe('decade catalog storage', () => {
  it('uses a verified release year at decade boundaries and keeps unknown dates separate', () => {
    expect(decadeFile({ id: 'a', start: '1970-01', debut: { release_date: '1969-12-20' } })).toBe('1960s.toml')
    expect(decadeFile({ id: 'b', start: '2000' })).toBe('2000s.toml')
    expect(decadeFile({ id: 'c', start: '' })).toBe('unknown.toml')
  })

  it('round-trips nested evidence and clears the former bucket after a date correction', async () => {
    const folder = await mkdtemp(join(tmpdir(), 'gl20c-catalog-'))
    folders.push(folder)
    const data = { schema_version: 1, groups: [], magazines: [], works: [
      { id: 'work-001', title: 'Test', start: '1969', original: { start: '1969' }, sources: { start: ['https://example.com/issue'] }, chapters: [{ date: '1969-12', title: 'First' }], cover_blur: true },
      { id: 'work-002', title: 'Unknown', start: '' },
    ] }
    await saveCatalog(data, folder)
    expect(await loadCatalog(folder)).toEqual(data)
    expect(await readFile(join(folder, 'catalog.toml'), 'utf8')).not.toContain('[[works]]')
    data.works[0].start = '1970'
    await saveCatalog(data, folder)
    expect(await loadCatalog(folder)).toEqual(data)
    expect((await readdir(join(folder, 'works'))).sort()).toEqual(['1960s.toml', '1970s.toml', 'unknown.toml'])
    expect(await readFile(join(folder, 'works', '1960s.toml'), 'utf8')).toContain('works = []')
  })
})
