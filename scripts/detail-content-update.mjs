// Reviewed migration batch; do not rerun over later manual synopsis edits.
import { loadCatalog, saveCatalog } from './catalog.mjs'

const data = await loadCatalog()
const synopses = {
  '003': ['イギリスで貧しく暮らす姉妹。姉が貴族の娘であると知った妹は、その身分を奪おうとする。', 'garasu-no-shiro'],
  '008': ['夏の別荘で一家に相次ぐ死と、謎めいた少女マヤ。レイナはマヤに惹かれながら、家族をめぐる秘密に近づいていく。', 'maya-no-souretsu'],
  '013': ['寄宿学校の少女エンジェルは、美しい転入生リリベットに心を奪われる。その出会いの後、学園には不穏な出来事が起こり始める。', 'hana-no-youna-lilibeth'],
  '015': ['女子校に入学した奈々子は、選ばれた生徒だけの組織「ソロリティ」に推薦される。周囲の反感や少女たちとの複雑な関係に向き合う学園ドラマ。', 'onii-sama-e'],
  '034': ['高校三年生の千明と親友の由奈。由奈は千明の片思いを知って怒り、二人の友情と恋心が揺れ動く。', 'shirobara-roman'],
  '039': ['女子高の演劇部が、創立記念日に向けてチェーホフの「桜の園」を準備する。部員それぞれの日常と心情を描く連作。', 'sakura-no-sono'],
  '042': ['王位継承者のエルミニア姫には、成人とともに結婚する定めがある。自らの生き方を求める姫は、一人の娘と出会う。', 'paros-no-ken'],
  '048': ['夫のもとを離れた女性が、学生時代の友人を訪ねる。再会を通して二人の想いを描く。', 'moonlight-flowers'],
  '076': ['親密に過ごすサキとミナコ。ミナコがサキに抱く激しい想いが、二人の関係を変えていく。', 'sheets-no-sukima'],
  '097': ['少女同士の関係を描く短編。', 'dessin'],
  '101': ['クラスメイトのサホコとリオ。家庭で孤立するリオにとってサホコは支えとなるが、サホコにも過去がある。二人が心を通わせる過程を描く。', 'piet'],
  '071': ['東京の女子短大に進学したリカは、新宿二丁目で美大生のミホと出会う。二人の交際と学生生活を描く。', "https://en.wikipedia.org/wiki/Rica_'tte_Kanji!%3F"],
  '082': ['祥華女学院の寄宿舎を舞台に、少女たちの日常と不思議な出会いを描く連作。過去と現在が交わり、異なる世代の物語がつながっていく。', 'https://ja.wikipedia.org/wiki/ひみつの階段'],
  '093': ['男性との関係で傷つく母や友人を見て育ったリリカは、転校生のカンナと親しくなる。友情を超える想いを抱く一方、カンナの家庭の事情を知ることになる。', 'http://occult-atoaji.sakura.ne.jp/?p=6910'],
}
const shops = {
  'amazon.co.jp': 'Amazon', 'suruga-ya.jp': '駿河屋', 'suruga-ya.com': '駿河屋',
  'order.mandarake.co.jp': 'まんだらけ', 'yodobashi.com': 'ヨドバシ',
  'books.rakuten.co.jp': '楽天ブックス', 'ebookstore.sony.jp': 'Reader Store',
  'booklive.jp': 'ブックライブ', 'manga.line.me': 'LINEマンガ',
  'ebookjapan.yahoo.co.jp': 'ebookjapan', 'netoff.co.jp': 'ネットオフ',
  'honyaclub.com': 'Honya Club', 'kinokuniya.co.jp': '紀伊國屋書店',
  'maruzenjunkudo.co.jp': '丸善ジュンク堂書店', 'ecs.toranoana.jp': 'とらのあな',
  'oryo-books.shop-pro.jp': '澱夜書房', 'supekuri.shop-pro.jp': 'すぺくり古本舎',
  'e-comi.shogakukan.co.jp': '小学館eコミックストア',
}
const reviews = {
  'ishiyuri.com': '石壁に百合の花咲く', 'blog.livedoor.jp': '百合な日々',
  'frostmoon.sakura.ne.jp': 'Frost Moon Project', 'fuyuri.seesaa.net': 'fuyuri.seesaa.net',
  'tokami.hatenablog.com': 'tokami.hatenablog.com',
  'tricolour22.hatenablog.com': 'tricolour22', 'ameblo.jp': 'manga-bookshelf',
}
let cleared = 0
for (const work of data.works) {
  work.original ||= {}
  if (work.summary && !work.sources?.summary?.length) {
    work.original.summary ??= work.summary
    work.summary = ''
    cleared++
  }
  const legacy = work.links.filter((link) => typeof link === 'string')
  if (legacy.length) work.original.links ??= JSON.stringify(legacy)
  const candidates = [...new Set([...legacy, ...work.debut?.sources || [], work.cover_source].filter(Boolean))]
  const links = work.links.filter((link) => typeof link !== 'string')
  for (const url of candidates) {
    let parsed
    try { parsed = new URL(url) } catch { continue }
    const host = parsed.hostname.replace(/^www\./, '')
    let category, label
    // Shop links come from cover editions or the original links, not issue listings.
    if ((url === work.cover_source || legacy.includes(url)) && shops[host]) {
      category = 'shop'; label = shops[host]
    } else if (host === 'r18.mangaz.com' && /\/(series|book)\/detail\//.test(parsed.pathname)) {
      category = 'shop'; label = 'マンガ図書館Z'
    } else if (reviews[host] && (host !== 'ameblo.jp' || /\/entry-/.test(parsed.pathname)) && (host !== 'blog.livedoor.jp' || parsed.pathname.startsWith('/yuri_amagasa/archives/'))) {
      category = 'review'; label = reviews[host]
    } else if (legacy.includes(url) && host === 'toshonoie.net') {
      category = 'reference'; label = '図書の家・作品リスト'
    } else if (legacy.includes(url) && host === 'naka-tomoko.com') {
      category = 'reference'; label = '名香智子・掲載誌リスト'
    }
    if (category && !links.some((link) => link.url === url)) links.push({ url, label, category })
  }
  work.links = links
  const synopsis = synopses[work.id.slice(5)]
  if (synopsis) {
    const [text, source] = synopsis
    work.summary = text
    work.sources ||= {}
    work.sources.summary = [source.startsWith('http') ? source : `https://mangal-db.com/manga/${source}`]
  }
}
await saveCatalog(data)
console.log(JSON.stringify({ archivedPrivateSummaries: cleared, sourcedSummaries: Object.keys(synopses).length, relatedLinks: data.works.reduce((n, w) => n + w.links.length, 0) }))
