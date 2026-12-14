import { loadCatalog, saveCatalog } from './catalog.mjs'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { parse, stringify } from 'smol-toml'
import sharp from 'sharp'

// Product pages, authors, editions and image URLs were inspected on Amazon Japan.
// Prepare thumbnails for visual review first; --apply imports only this reviewed batch.
const checkedAt = '2026-12-14'
const rows = [
  ['001', '4778030230', '51Dt1aaYRnL._SY385_.jpg', '完全復刻版「パリー東京」「さくら並木」・小学館クリエイティブ（2006）'],
  ['004', 'B000J8PYR2', '51EUpsM6+FL._SY445_SX342_ML2_.jpg', 'シークレット・ラブ・サンコミックス／矢代まさこ名作シリーズ（1978）'],
  ['005', 'B00AOJIEC8', '713jIWpzrDL._SY385_.jpg', 'マリア 上・マンガの金字塔／グループ・ゼロ・Kindle版'],
  ['007', 'B0719W9P22', '9139j9dMCiL._SY385_.jpg', 'ふたりぽっち・フェアベルコミックス・Kindle版'],
  ['010', 'B00IHRNJJW', '71nAEvizhkL._SY385_.jpg', 'ゆれる早春・フェアベルコミックス・Kindle版'],
  ['011', 'B0H61QQ5Z6', '71KwAC7CxwL._SY385_.jpg', 'アリエスの乙女たち 第1巻・コルク・Kindle版'],
  ['014', 'B01EQOZ3CK', '91CyvhXMrvL._SY425_.jpg', '従姉ヴァレリア 第1巻・ホラーM／ぶんか社・Kindle版'],
  ['016', 'B0105ZQSZ0', 'A1ug3l13BcL._SY385_.jpg', '裸足のメイ・ぶんか社コミックス・Kindle版'],
  ['019', 'B00HWMWPSE', '81PGZ+rW8ML._SY425_.jpg', '孔雀の微笑 第1巻・オフィス漫・Kindle版'],
  ['021', 'B01EQOZ3SO', '91Z0QVZH+LL._SY385_.jpg', '真紅に燃ゆ 第1巻・ホラーM／ぶんか社・Kindle版'],
  ['023', '4088600029', '41Apu1fOfgL.jpg', 'ひぐらしの森・ぶーけコミックス／集英社'],
  ['025', '4257916974', '517PNK3-b+L.jpg', 'メデュウサ・サンコミックス／朝日ソノラマ（1982）'],
  ['026', '4938844087', '51Vdbu+nXwL._SY385_.jpg', '海辺のカイン・樹村みのり作品集 少女編／ヘルスワーク協会（1998）'],
  ['027', 'B01ANS529C', '71ip4N1zvfL._SY342_.jpg', 'わたなべまさこ名作集 悪女シリーズ2「蜜の味」・マーガレットコミックスDIGITAL・Kindle版'],
  ['028', 'B0753CZ5H2', '71+pVujEM+L._SY385_.jpg', '彼女たち・ビーグリー・Kindle版'],
  ['030', 'B0FRRK4N16', '81il--vs00L._SY385_.jpg', '終止符（ピリオド）の響き・Kissコミックス／講談社・Kindle版'],
  ['033', '4088542533', '517bL2rEnOL._SY385_.jpg', '収録集「できそこないの赤毛のアン」・セブンティーン・コミックス／集英社'],
  ['035', '409172101X', '51yfLS9HZJL._SY385_.jpg', '収録集「秋の蝶」・プチフラワーコミックス／小学館'],
  ['036', 'B01IEGDVB6', '710DA5NC5iL._SY385_.jpg', '収録集「熱帯椿」・ビーグリー・Kindle版'],
  ['041', '4088640209', '51x7eGB6njL._SY385_.jpg', '収録集「バッドコネクション」・YOUNG YOUコミックス／集英社'],
  ['043', 'B009SHWVXU', '714jVewFzLL._SY425_.jpg', '麒麟館グラフィティー 第1巻・フラワーコミックス／小学館・Kindle版'],
  ['045', 'B09KH3BKMW', '81dQK4yWOJL._SY385_.jpg', 'ゆめのかよいじ【雑誌掲載版】・Jコミックテラス×ナンバーナイン・Kindle版（2021）'],
  ['050', 'B01BVM1798', '91WdTsmT3-L._SY385_.jpg', '収録集「花がたり」・ぶんか社・Kindle版'],
  ['059', 'B07H5D2P8V', '71lQWyQQXsL._SY342_.jpg', '収録集「うそつきな唇」・マーガレットコミックスDIGITAL・Kindle版'],
  ['064', '4049280590', '4163+H8hI6L._SY385_.jpg', 'わがままジュリエット 前編・KADOKAWA（1994）'],
  ['066', '486720370X', '71grtcR6x5L._SY385_.jpg', '街角花だより 新装版・ゼノンコミックスDX／コアミックス（2022）'],
  ['073', '439638033X', '610Tz+gSp2L._SY385_.jpg', '収録集「デイト」・祥伝社コミック文庫／南Q太傑作選2（2006）'],
  ['075', 'B014J1FA14', '51U-s7kWasL._SY445_SX342_QL70_ML2_.jpg', 'シーツの隙間／ラブ・ヴァイブス 合本・祥伝社コミック文庫・Kindle版'],
  ['077', '4396380291', '816s34EZM0L._SY342_.jpg', '収録集「かみさまお願い」・祥伝社コミック文庫／南Q太傑作選1（2005）'],
  ['078', '482119631X', '51whuCj2oCL._SY385_.jpg', '収録集「愚図な女ばかりじゃないぜ」・BUNKA COMICS／ぶんか社（1997）'],
  ['087', '4870313812', '51SV6ETM8ML._SY342_.jpg', 'あたしの女に手を出すな・飛鳥新社（1999）'],
  ['095', '439676202X', '81X4ASJlApL._SY385_.jpg', '天井の下・フィールコミックスゴールド／祥伝社（1999、第4話収録）'],
  ['097', '4764818892', '51vCIuwTa4L._SY385_.jpg', 'デッサン・近代映画社（1999）'],
  ['098', 'B07SWRHM96', '71oB6aYt+zL._SY342_.jpg', '秘密の花園・りぼんマスコットコミックスDIGITAL・Kindle版'],
  ['102', 'B01G8KG03Q', '519hwVDwROL._SY445_SX342_QL70_ML2_.jpg', '収録集「ご主人様に甘いりんごのお菓子」第1巻・バーズコミックス デラックス／幻冬舎コミックス・Kindle版'],
]
const candidates = rows.map(([id, asin, image, edition]) => ({ id: `work-${id}`, page: `https://www.amazon.co.jp/dp/${asin}`, image: `https://m.media-amazon.com/images/I/${image}`, edition, checked_at: checkedAt }))
const staging = '.npm-cache/amazon-cover-review'
await mkdir(staging, { recursive: true })

if (!process.argv.includes('--apply')) {
  const queue = [...candidates]
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let item; (item = queue.shift());) {
      const response = await fetch(item.image, { signal: AbortSignal.timeout(25000) })
      if (!response.ok) throw new Error(`${item.id}: HTTP ${response.status}`)
      const input = Buffer.from(await response.arrayBuffer())
      const original = await sharp(input).metadata()
      if (original.width < 70 || original.height < 100) throw new Error(`${item.id}: placeholder rejected`)
      const output = await sharp(input).rotate().resize({ width: 320, height: 448, fit: 'inside', withoutEnlargement: true }).png({ palette: true, colours: 128, quality: 70, compressionLevel: 9 }).toBuffer()
      await writeFile(`${staging}/${item.id}.png`, output)
      await writeFile(`${staging}/${item.id}.json`, JSON.stringify({ original_bytes: input.length, original_width: original.width, original_height: original.height }))
      console.log(`${item.id}: staged ${output.length} bytes`)
    }
  }))
  for (let start = 0; start < candidates.length; start += 12) {
    const batch = candidates.slice(start, start + 12)
    const tiles = await Promise.all(batch.map(async (item, index) => ({ input: await sharp(`${staging}/${item.id}.png`).resize({ width: 145, height: 205, fit: 'contain', background: '#eee9e1' }).extend({ bottom: 24, background: '#eee9e1' }).composite([{ input: Buffer.from(`<svg width="145" height="24"><text x="10" y="18" font-size="15">${item.id}</text></svg>`), top: 205, left: 0 }]).png().toBuffer(), left: index % 6 * 155, top: Math.floor(index / 6) * 239 })))
    await sharp({ create: { width: 930, height: 478, channels: 3, background: '#ffffff' } }).composite(tiles).png().toFile(`${staging}/review-${start / 12 + 1}.png`)
  }
} else {
  const data = await loadCatalog()
  const previousCandidates = parse(await readFile('data/cover-candidates.toml', 'utf8'))
  const manifest = JSON.parse(await readFile('data/cover-sources.json', 'utf8'))
  for (const item of candidates) {
    const work = data.works.find((work) => work.id === item.id)
    if (!work || work.cover_source || previousCandidates.covers.some((cover) => cover.id === item.id)) throw new Error(`${item.id}: existing cover protected`)
    const output = await readFile(`${staging}/${item.id}.png`)
    const original = JSON.parse(await readFile(`${staging}/${item.id}.json`, 'utf8'))
    const info = await sharp(output).metadata()
    if (info.width > 320 || info.height > 448) throw new Error(`${item.id}: oversized staged image`)
    await writeFile(`public/${work.cover}`, output)
    work.cover_source = item.page
    work.cover_image_url = item.image
    work.cover_edition = item.edition
    previousCandidates.covers.push(item)
    manifest.push({ title: work.title, file: work.cover, page: item.page, image: item.image, edition: item.edition, width: info.width, height: info.height, bytes: output.length, ...original, checked_at: checkedAt })
  }
  await saveCatalog(data)
  await writeFile('data/cover-candidates.toml', stringify(previousCandidates))
  await writeFile('data/cover-sources.json', JSON.stringify(manifest, null, 2) + '\n')
  console.log(`Imported ${candidates.length} visually reviewed Amazon covers.`)
}
