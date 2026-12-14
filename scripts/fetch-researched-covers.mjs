import { loadCatalog, saveCatalog } from './catalog.mjs'
import { readFile, writeFile } from 'node:fs/promises'
import { parse } from 'smol-toml'
import sharp from 'sharp'

const data = await loadCatalog()
const candidates = parse(await readFile('data/cover-candidates.toml', 'utf8')).covers
const manifest = JSON.parse(await readFile('data/cover-sources.json', 'utf8'))
const requested = new Set(process.argv.slice(2))
for (const candidate of candidates.filter((item) => !requested.size || requested.has(item.id))) {
  const work = data.works.find((item) => item.id === candidate.id)
  if (candidate.image.startsWith('local:')) {
    console.log(`${candidate.id}: Keeping the reviewed local image; no remote original is available.`)
    continue
  }
  try {
    const response = await fetch(candidate.image, { signal: AbortSignal.timeout(20000) })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const input = Buffer.from(await response.arrayBuffer())
    const metadata = await sharp(input).metadata()
    if (metadata.width < 70 || metadata.height < 100) throw new Error('Placeholder rejected')
    let pipeline = sharp(input).rotate()
    if (candidate.crop) {
      const [left, top, width, height] = candidate.crop
      pipeline = pipeline.extract({ left, top, width, height })
    }
    const [width, height] = candidate.size || [320, 448]
    const output = await pipeline.resize({ width, height, fit: 'inside', withoutEnlargement: true }).png({ palette: true, colours: 128, quality: 70, compressionLevel: 9 }).toBuffer()
    await writeFile(`public/${work.cover}`, output)
    work.cover_source = candidate.page
    work.cover_image_url = candidate.image
    work.cover_edition = candidate.edition
    const info = await sharp(output).metadata()
    const record = { title: work.title, file: work.cover, page: candidate.page, image: candidate.image, edition: candidate.edition, ...(candidate.crop ? { crop: candidate.crop } : {}), ...(candidate.size ? { size: candidate.size } : {}), width: info.width, height: info.height, bytes: output.length, original_width: metadata.width, original_height: metadata.height, original_bytes: input.length, checked_at: candidate.checked_at || '2026-12-13' }
    const previous = manifest.findIndex((item) => item.file === work.cover)
    if (previous < 0) manifest.push(record)
    else manifest[previous] = record
    console.log(`${work.id} ${work.title}: ${metadata.width}×${metadata.height}, ${input.length} → ${output.length} bytes`)
  } catch (error) { console.log(`${work.id}: ${error.message}`) }
}
await saveCatalog(data)
await writeFile('data/cover-sources.json', JSON.stringify(manifest, null, 2) + '\n')
