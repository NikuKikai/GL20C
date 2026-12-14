import { loadCatalog, saveCatalog } from './catalog.mjs'
import { readFile, writeFile } from 'node:fs/promises'
import { parse, stringify } from 'smol-toml'
import sharp from 'sharp'

// These six source pages were supplied by the user and inspected before import.
// Crop coordinates refer to the original downloaded image, before resizing.
const checkedAt = '2026-12-14'
const covers = [
  { id: 'work-002', page: 'https://ameblo.jp/manga-bookshelf/image-12450874907-15095113243.html', image: 'https://stat.ameba.jp/user_images/20220330/09/manga-bookshelf/a7/26/j/o0788108615095113243.jpg?caw=1125', edition: 'ふたりの花物語・竹本みつる・ブログ掲載の書影（紫色装丁）' },
  { id: 'work-012', page: 'https://www.amazon.co.jp/dp/B00007CFSI', image: 'https://m.media-amazon.com/images/I/91TvZfcwmlL._SX445_.jpg', edition: '青い鳥飛ばそ! 第1巻「愛と憎しみの出会いの巻」・セブンティーンコミックス／集英社（2冊セット画像の左側）', crop: [0, 0, 225, 342] },
  { id: 'work-024', page: 'https://www.yodobashi.com/product/100000009002596997/', image: 'https://image.yodobashi.com/product/100/000/009/002/596/997/100000009002596997_10204.jpg', edition: 'スキャンダルムーンは夜の夢・竹書房文庫 MC1（書影の外側白余白を除去）', crop: [112, 80, 183, 250] },
  { id: 'work-032', page: 'https://www.suruga-ya.jp/product/detail/502019958', image: 'https://cdn.suruga-ya.jp/database/pics_webp/game/502019958.jpg.webp', edition: 'イブたちの部屋・GLコミックス／主婦の友社' },
  { id: 'work-038', page: 'https://www.suruga-ya.jp/product/detail/502034607?tenpo_cd=', image: 'https://cdn.suruga-ya.jp/database/pics_webp/game/502034607.jpg.webp', edition: 'イブたちのバレンタイン・GLコミックス／主婦の友社' },
  { id: 'work-046', page: 'https://oryo-books.shop-pro.jp/?pid=40011200', image: 'https://img08.shop-pro.jp/PA01038/015/product/40011200.jpg?cmsp_timestamp=20251005193420', edition: '天使たちの午後II・SABE／白夜書房（古書店記載1988年初版）' },
]
const data = await loadCatalog()
const candidates = parse(await readFile('data/cover-candidates.toml', 'utf8'))
const manifest = JSON.parse(await readFile('data/cover-sources.json', 'utf8'))
if (covers.some((cover) => data.works.find((work) => work.id === cover.id)?.cover_source || candidates.covers.some((item) => item.id === cover.id))) throw new Error('Existing covers protected; this import is not intended for reruns.')

for (const candidate of covers) {
  const work = data.works.find((work) => work.id === candidate.id)
  const input = await readFile(`.npm-cache/user-cover-review/${candidate.id}.original`)
  const original = await sharp(input).metadata()
  let pipeline = sharp(input).rotate()
  if (candidate.crop) {
    const [left, top, width, height] = candidate.crop
    pipeline = pipeline.extract({ left, top, width, height })
  }
  const output = await pipeline.resize({ width: 320, height: 448, fit: 'inside', withoutEnlargement: true }).png({ palette: true, colours: 128, quality: 70, compressionLevel: 9 }).toBuffer()
  const info = await sharp(output).metadata()
  await writeFile(`public/${work.cover}`, output)
  work.cover_source = candidate.page
  work.cover_image_url = candidate.image
  work.cover_edition = candidate.edition
  candidates.covers.push({ ...candidate, checked_at: checkedAt })
  manifest.push({ title: work.title, file: work.cover, ...candidate, width: info.width, height: info.height, bytes: output.length, original_width: original.width, original_height: original.height, original_bytes: input.length, checked_at: checkedAt })
  console.log(`${work.id} ${work.title}: ${info.width}×${info.height}, ${output.length} bytes`)
}
await saveCatalog(data)
await writeFile('data/cover-candidates.toml', stringify(candidates))
await writeFile('data/cover-sources.json', JSON.stringify(manifest, null, 2) + '\n')
