import { loadCatalog, saveCatalog } from './catalog.mjs'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { parse, stringify } from 'smol-toml'
import sharp from 'sharp'

// Sources and collection relationships are documented in collection-cover-research.md.
// Prepare cached images for visual review before importing with --apply.
const checkedAt = '2026-12-14'
const m = (code) => `https://order.mandarake.co.jp/order/detailPage/item?itemCode=${code}`
const mi = (path) => `https://img.mandarake.co.jp/webshopimg/${path}.jpg`
const s = (code) => `https://www.suruga-ya.jp/product/detail/${code}`
const si = (code) => `https://cdn.suruga-ya.jp/database/pics_webp/game/${code}.jpg.webp`
const rows = [
  ['049', s('503025570'), si('503025570'), '収録集「奥浩哉短編集 赤 完全版」・ヤングジャンプコミックス／集英社'],
  ['054', m('1053011673'), mi('01/01/835/0101085835/01010858351'), '収録集「花のあるくらし」・JUPITER COMICS／大洋図書'],
  ['057', m('1053011673'), mi('01/01/835/0101085835/01010858351'), '収録集「花のあるくらし」・JUPITER COMICS／大洋図書'],
  ['062', 'https://www.ishiyuri.com/entry/20001129/975508200', 'http://ecx.images-amazon.com/images/I/61EDKX50D7L._SL160_.jpg', 'プリティ・タフ・Hard comics／大都社（2000）'],
  ['063', m('1164828560'), mi('01/01/428/0101202428/01012024280'), 'STAINLESS NIGHT 2010 LINEAR・プラザコミックス／蒼竜社'],
  ['065', s('503048967'), si('503048967'), 'モグモグちゅうりっぷ 第1巻・バーガーSC／スコラ（1994）'],
  ['069', 'https://books.rakuten.co.jp/rb/10054125/', 'https://tshop.r10s.jp/book/cabinet/8838/88386192.jpg?downsize=600:*', 'STAINLESS NIGHT 2021 SAYAKA・2003年版／ISBN 9784883861927'],
  ['070', m('1187651191'), mi('01/01/097/0101104097/01011040970'), 'ラブタンバリン・フランス書院コミック文庫'],
  ['071', 'https://www.suruga-ya.jp/kaitori/kaitori_detail/XA23274', 'https://cdn.suruga-ya.jp/pics_webp/boxart_m/xa23274m.jpg.webp', 'リカって感じ!?・anise別冊／テラ出版（2003）'],
  ['084', m('1087317425'), mi('01/01/386/0101081386/01010813861'), '麗人な女性・エメラルドコミックス／宙出版・主婦と生活社'],
  ['085', 'https://www.suruga-ya.jp/kaitori/kaitori_detail/XD946', 'https://cdn.suruga-ya.jp/pics_webp/boxart_m/xd946m.jpg.webp', '収録集「STUDY AFTER SCHOOL」新装版・コアマガジン（2001）／ISBN 9784877344382'],
  ['091', s('504005218'), si('504005218'), 'Dystopia・ガムコミックス／ワニブックス（2001）'],
  ['094', 'https://www.fukkan.com/fk/VoteDetail?no=20653', 'https://images-na.ssl-images-amazon.com/images/P/4088487788.09.LZZZZZZZ.jpg', '収録集「DIVE」・ぶ〜けマーガレットコミックス／集英社（1998）／ISBN 9784088487786'],
  ['103', s('502028526'), si('502028526'), '収録集「ディアマイン」第1巻・花とゆめコミックス／白泉社（2000）'],
  ['110', 'https://www.amazon.co.jp/dp/4396380291', 'https://m.media-amazon.com/images/I/816s34EZM0L._SY342_.jpg', '収録集「かみさまお願い」・祥伝社コミック文庫／南Q太傑作選1（2005）'],
  ['111', 'https://www.cmoa.jp/title/11967/', 'https://cmoa.akamaized.net/data/image/title/title_0000011967/VOLUME/100000119670001.jpg', 'シークレットガーデン・江川広実／天児鳥子・ぶんか社・電子版'],
]
const covers = rows.map(([id, page, image, edition]) => ({ id: `work-${id}`, page, image, edition, checked_at: checkedAt }))
const folder = '.npm-cache/collection-cover-review'
await mkdir(folder, { recursive: true })
if (!process.argv.includes('--apply')) {
  const outcomes = await Promise.allSettled(covers.map(async (cover) => {
    const response = await fetch(cover.image, { signal: AbortSignal.timeout(30000) })
    if (!response.ok) throw new Error(`${cover.id}: HTTP ${response.status}`)
    const input = Buffer.from(await response.arrayBuffer())
    const metadata = await sharp(input).metadata()
    await writeFile(`${folder}/${cover.id}.original`, input)
    await sharp(input).resize({ width: 180, height: 250, fit: 'inside', withoutEnlargement: true }).png().toFile(`${folder}/${cover.id}.png`)
    return { id: cover.id, width: metadata.width, height: metadata.height, bytes: input.length }
  }))
  for (const outcome of outcomes) console.log(outcome.status === 'fulfilled' ? outcome.value : String(outcome.reason))
} else {
  const data = await loadCatalog()
  const candidates = parse(await readFile('data/cover-candidates.toml', 'utf8'))
  const manifest = JSON.parse(await readFile('data/cover-sources.json', 'utf8'))
  if (covers.some((cover) => data.works.find((work) => work.id === cover.id)?.cover_source || candidates.covers.some((item) => item.id === cover.id))) throw new Error('Existing covers protected; do not rerun this import.')
  const prepared = []
  for (const cover of covers) {
    const input = await readFile(`${folder}/${cover.id}.original`)
    const original = await sharp(input).metadata()
    if (original.width < 70 || original.height < 100) throw new Error(`Placeholder rejected: ${cover.id}`)
    const output = await sharp(input).rotate().resize({ width: 320, height: 448, fit: 'inside', withoutEnlargement: true }).png({ palette: true, colours: 128, quality: 70, compressionLevel: 9 }).toBuffer()
    prepared.push({ cover, input, original, output, info: await sharp(output).metadata() })
  }
  for (const { cover, input, original, output, info } of prepared) {
    const work = data.works.find((item) => item.id === cover.id)
    await writeFile(`public/${work.cover}`, output)
    Object.assign(work, { cover_source: cover.page, cover_image_url: cover.image, cover_edition: cover.edition })
    candidates.covers.push(cover)
    manifest.push({ title: work.title, file: work.cover, ...cover, width: info.width, height: info.height, bytes: output.length, original_width: original.width, original_height: original.height, original_bytes: input.length })
    console.log(`${work.id}: ${info.width}×${info.height}, ${output.length} bytes`)
  }
  const sayuri = data.works.find((work) => work.id === 'work-110')
  sayuri.collection = 'かみさまお願い'
  sayuri.sources.collection = ['https://lily.matrix.jp/yuri/index.cgi?page=20%E4%B8%96%E7%B4%80%E3%81%AE%E7%99%BE%E5%90%88%E6%BC%AB%E7%94%BB', 'https://blog.livedoor.jp/yuri_amagasa/archives/31139085.html']
  await saveCatalog(data)
  await writeFile('data/cover-candidates.toml', stringify(candidates))
  await writeFile('data/cover-sources.json', JSON.stringify(manifest, null, 2) + '\n')
}
