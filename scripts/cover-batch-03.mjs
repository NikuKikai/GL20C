import { readFile, writeFile } from 'node:fs/promises'
import { parse, stringify } from 'smol-toml'

// Review downloaded images before retaining candidates in the catalog.
const path = 'data/cover-candidates.toml'
const data = parse(await readFile(path, 'utf8'))
const pages = [
  ['017', 'https://ebookstore.sony.jp/title/00548172/', '収録短編集「愛のあらし」・講談社電子版'],
  ['029', 'https://books.rakuten.co.jp/rb/1519217/', 'アプローズ－喝采－1・秋田文庫（2003）', 'https://tshop.r10s.jp/book/cabinet/2531/25317831.jpg?downsize=600:*'],
  ['037', 'https://manga.line.me/product/periodic?id=S141033', 'ひとりぼっちのパンドラ2・ビーグリー電子配信版', 'https://cdn-manga-static-file-origin.ldf-static.net/0hGSuqkGreGHxICAoRMDFnK31VHhMxZA91Ij5JSDNPEg97b1kpJGoDTThNRkxgPl96IDo/xxlarge'],
  ['040', 'https://e-comi.shogakukan.co.jp/books/091786010000d0000000?rcmd=a3', '純愛はジゴロの愉しみ・小学館電子版'],
  ['042', 'https://mangal-db.com/manga/paros-no-ken', 'パロスの剣1・電子書籍版'],
  ['044', 'https://shogakukan-comic.jp/book?jdcn=091787710000d0000000', 'アポローンは嫉妬する・PFビッグコミックス', 'https://shogakukan-comic.jp/book-images/w400/books/4091787711.jpg'],
  ['048', 'https://mangal-db.com/manga/moonlight-flowers', '津雲むつみ傑作選5 Moonlight Flowers・YOU漫画文庫（2001）', 'https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/2196/9784087852196.jpg?_ex=200x200'],
  ['051', 'https://e-comi.shogakukan.co.jp/books/091321120000d0000000?rcmd=a3', '収録短編集「おだまり！」・小学館電子版'],
  ['052', 'https://manga.line.me/product/periodic?id=S126391', '危険な二人・KADOKAWA電子配信版', 'https://cdn-manga-static-file-origin.ldf-static.net/0hdQAt1E47O358DS_fR3tEKUlQPREFYSx3FjtqSgdKMQ1PbXsrEGgkEAlIZU9QPil7EGs/xxlarge'],
  ['060', 'https://booklive.jp/product/index/title_id/20014949/vol_no/001', '花井ちゃんのレッスン・ビーグリー電子版（2017）'],
  ['061', 'https://mangaseek.net/work/12831.html', 'あなたとスキャンダル1・りぼんマスコットコミックス'],
  ['068', 'https://books.bunshun.jp/ud/book/num/9784168110481', 'ハトシェプスト・文春文庫ビジュアル版（1998）'],
  ['076', 'https://mangal-db.com/manga/sheets-no-sukima', 'シーツの隙間・FEEL COMICS GOLD（1996）'],
  ['081', 'https://mangal-db.com/manga/angel-bless', 'エンジェル・ブレス・FEEL COMICS（1997）'],
  ['093', 'https://www.kodansha.co.jp/comic/products/0000036484', '収録短編集「いたみ」・講談社コミックスデザート（1998）'],
]
for (const [number, page, edition, explicitImage] of pages) {
  const id = `work-${number}`
  if (data.covers.some((item) => item.id === id)) continue
  try {
    const html = await (await fetch(page, { signal: AbortSignal.timeout(15000) })).text()
    const tag = html.match(/<meta[^>]*property=["']og:image["'][^>]*>/i)?.[0]
    const image = explicitImage || tag?.match(/content=["']([^"']+)/i)?.[1]
    if (!image || /now.printing|no.image|default|logo/i.test(image)) throw new Error('No usable cover image')
    data.covers.push({ id, page, image: image.replaceAll('&amp;', '&'), edition })
    console.log(`${id}: candidate recorded`)
  } catch (error) { console.log(`${id}: ${error.message}`) }
}
await writeFile(path, '# Reviewed bibliographic pages. Cover editions are not magazine debut dates.\n\n' + stringify(data))
