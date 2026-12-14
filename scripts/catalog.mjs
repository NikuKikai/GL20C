import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { parse, stringify } from 'smol-toml'

export function decadeFile(work) {
  const date = work.debut?.release_date || work.start
  if (!date) return 'unknown.toml'
  if (!/^\d{4}(?:-|$)/.test(date)) throw new Error(`Invalid timeline date for ${work.id}: ${date}`)
  return `${Math.floor(Number(date.slice(0, 4)) / 10) * 10}s.toml`
}

export async function loadCatalog(directory = 'data') {
  const common = parse(await readFile(join(directory, 'catalog.toml'), 'utf8'))
  // Keep the initial one-file import readable during migration.
  if (Array.isArray(common.works)) return common
  const folder = join(directory, 'works')
  const files = (await readdir(folder)).filter((file) => file.endsWith('.toml')).sort()
  const parts = await Promise.all(files.map(async (file) => {
    const data = parse(await readFile(join(folder, file), 'utf8'))
    if (!Array.isArray(data.works)) throw new Error(`Missing works array: ${file}`)
    return data.works
  }))
  const works = parts.flat().sort((a, b) => a.id.localeCompare(b.id))
  if (new Set(works.map((work) => work.id)).size !== works.length) throw new Error('Duplicate work ID across decade files')
  return { ...common, works }
}

export async function saveCatalog(data, directory = 'data') {
  const { works, ...common } = data
  const folder = join(directory, 'works')
  await mkdir(folder, { recursive: true })
  const buckets = new Map()
  for (const work of [...works].sort((a, b) => a.id.localeCompare(b.id))) {
    const file = decadeFile(work)
    if (!buckets.has(file)) buckets.set(file, [])
    buckets.get(file).push(work)
  }
  // Clear stale buckets without deleting files when a corrected date moves the last entry.
  const previous = (await readdir(folder)).filter((file) => file.endsWith('.toml'))
  for (const file of new Set([...previous, ...buckets.keys()])) {
    const heading = file === 'unknown.toml' ? 'Works with an unknown timeline year.' : `Works in the ${file.replace('.toml', '')}.`
    await writeFile(join(folder, file), `# ${heading}\n# Verified release dates take precedence over provisional issue dates.\n\n` + stringify({ works: buckets.get(file) || [] }))
  }
  await writeFile(join(directory, 'catalog.toml'), '# Shared schema, groups and magazines.\n# Work entries are maintained in works/<decade>s.toml and works/unknown.toml.\n\n' + stringify(common))
}
