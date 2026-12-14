import { loadCatalog, saveCatalog } from './catalog.mjs'
import { readFile, writeFile } from 'node:fs/promises'
import { parse, stringify } from 'smol-toml'
import sharp from 'sharp'

// The user supplied this magazine spread after the original X post became restricted.
// Keep a cropped card image and a separate, compressed full spread for the detail view.
const inputPath = process.argv[2]
if (!inputPath) throw new Error('Usage: node scripts/cover-batch-07-lips.mjs <original-image.jpg>')
const data = await loadCatalog()
const candidates = parse(await readFile('data/cover-candidates.toml', 'utf8'))
const manifest = JSON.parse(await readFile('data/cover-sources.json', 'utf8'))
const work = data.works.find((item) => item.id === 'work-047')
if (work.cover_source || candidates.covers.some((item) => item.id === work.id)) throw new Error('Existing cover protected; do not rerun this import.')
const input = await readFile(inputPath)
const original = await sharp(input).metadata()
if (original.width !== 1200 || original.height !== 895) throw new Error('Unexpected original dimensions; review the crop before importing.')
const crop = [0, 0, 600, 895]
const cover = await sharp(input).extract({ left: 0, top: 0, width: 600, height: 895 }).resize({ width: 320, height: 448, fit: 'inside', withoutEnlargement: true }).png({ palette: true, quality: 70, compressionLevel: 9 }).toBuffer()
const full = await sharp(input).resize({ width: 1000, withoutEnlargement: true }).webp({ quality: 82, effort: 6 }).toBuffer()
const coverInfo = await sharp(cover).metadata()
const fullInfo = await sharp(full).metadata()
const candidate = { id: work.id, page: 'https://x.com/FlorsEnversa/status/1617654442043768832/photo/1', image: 'local:FnMQC0FXEAAni_V.jpg', edition: '「唇」・花村えい子・雑誌掲載のカラー扉見開き（カードは左半分、詳細は全体／ユーザー提供画像）', crop, checked_at: '2026-12-14' }
work.cover_source = candidate.page
work.cover_image_url = candidate.image
work.cover_edition = candidate.edition
work.detail_image = 'covers/work-047-full.webp'
await writeFile(`public/${work.cover}`, cover)
await writeFile(`public/${work.detail_image}`, full)
candidates.covers.push(candidate)
manifest.push({ title: work.title, file: work.cover, ...candidate, width: coverInfo.width, height: coverInfo.height, bytes: cover.length, original_width: original.width, original_height: original.height, original_bytes: input.length, detail_file: work.detail_image, detail_width: fullInfo.width, detail_height: fullInfo.height, detail_bytes: full.length })
await saveCatalog(data)
await writeFile('data/cover-candidates.toml', stringify(candidates))
await writeFile('data/cover-sources.json', JSON.stringify(manifest, null, 2) + '\n')
console.log({ original: input.length, card: { width: coverInfo.width, height: coverInfo.height, bytes: cover.length }, full: { width: fullInfo.width, height: fullInfo.height, bytes: full.length } })
