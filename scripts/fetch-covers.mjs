import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { parse, stringify } from 'smol-toml'
import sharp from 'sharp'

const catalogPath = 'data/catalog.toml'
const data = parse(await readFile(catalogPath, 'utf8'))
await mkdir('public/covers', { recursive: true })
const blank = await sharp({ create: { width: 320, height: 448, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 0 } } }).png().toBuffer()
for (const work of data.works) {
  try { await readFile(`public/${work.cover}`) } catch { await writeFile(`public/${work.cover}`, blank) }
}
const sources = [
  ['おにいさまへ…', 'https://mangal-db.com/manga/onii-sama-e'],
  ['櫻の園', 'https://mangal-db.com/manga/sakura-no-sono'],
  ['ガラスの城', 'https://mangal-db.com/manga/garasu-no-shiro'],
  ['ピエタ', 'https://mangal-db.com/manga/piet'],
  ['花のようなリリベット', 'https://mangal-db.com/manga/hana-no-youna-lilibeth'],
  ['摩耶の葬列', 'https://mangal-db.com/manga/maya-no-souretsu'],
  ['白い部屋のふたり', 'https://izenmi.github.io/manga-db/works/shiroiheyanofutari/'],
]
const found = []
await Promise.allSettled(sources.map(async ([title, page]) => {
  const work = data.works.find((w) => w.title === title)
  try {
    const response = await fetch(page, { signal: AbortSignal.timeout(25000) })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const html = await response.text()
    const tags = html.match(/<img\b[^>]+>/g) || []
    const match = tags.find((tag) => tag.includes(title) && /src="https?:/.test(tag))
    const tag = match
    const imageUrl = tag?.match(/\bsrc="([^"]+)"/)?.[1]?.replaceAll('&amp;', '&')
    if (!imageUrl) throw new Error('No matching cover image')
    const imageResponse = await fetch(imageUrl, { signal: AbortSignal.timeout(25000) })
    if (!imageResponse.ok) throw new Error(`Image HTTP ${imageResponse.status}`)
    const original = Buffer.from(await imageResponse.arrayBuffer())
    const metadata = await sharp(original).metadata()
    if ((metadata.width || 0) < 50) throw new Error('Placeholder image rejected')
    const output = await sharp(original).rotate().resize({ width: 420, height: 580, fit: 'inside', withoutEnlargement: true }).png({ compressionLevel: 9, palette: true, quality: 85 }).toBuffer()
    await writeFile(`public/${work.cover}`, output)
    work.cover_source = page
    work.cover_image_url = imageUrl
    found.push({ title, page, image: imageUrl, original_bytes: original.length, bytes: output.length })
    console.log(`${title}: ${metadata.width}×${metadata.height}, ${original.length} → ${output.length} bytes`)
    // Related cover thumbnails are individually labeled by the source page.
    for (const relatedTitle of ['ベルサイユのばら', 'アリエスの乙女たち']) {
      const related = data.works.find((w) => w.title === relatedTitle)
      const relatedTag = tags.find((t) => t.includes(`alt="${relatedTitle}"`))
      const url = relatedTag?.match(/\bsrc="([^"]+)"/)?.[1]?.replaceAll('&amp;', '&')
      if (!related || !url || related.cover_source) continue
      const res = await fetch(url, { signal: AbortSignal.timeout(15000) })
      if (!res.ok) continue
      const bytes = Buffer.from(await res.arrayBuffer())
      const resized = await sharp(bytes).resize({ width: 420, height: 580, fit: 'inside', withoutEnlargement: true }).png({ compressionLevel: 9, palette: true, quality: 85 }).toBuffer()
      await writeFile(`public/${related.cover}`, resized)
      related.cover_source = page
      related.cover_image_url = url
      found.push({ title: relatedTitle, page, image: url, original_bytes: bytes.length, bytes: resized.length })
    }
  } catch (error) { console.log(`${title}: ${error.message}`) }
}))
await writeFile(catalogPath, '# Dates use issue year/month; missing values remain unknown.\n# Magazine classifications are provisional and editable.\n\n' + stringify(data))
const manifest = await Promise.all(data.works.filter((work) => work.cover_source).map(async (work) => {
  const bytes = await readFile(`public/${work.cover}`)
  const metadata = await sharp(bytes).metadata()
  return { title: work.title, file: work.cover, page: work.cover_source, image: work.cover_image_url, width: metadata.width, height: metadata.height, bytes: bytes.length, original_bytes: found.find((cover) => cover.title === work.title)?.original_bytes }
}))
await writeFile('data/cover-sources.json', JSON.stringify(manifest, null, 2) + '\n')
console.log(`${data.works.filter((w) => w.cover_source).length} covers; remaining files are transparent PNG placeholders.`)
