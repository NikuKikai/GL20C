import { readFile, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { parse, stringify } from 'smol-toml'

// Issue labels are evidence for issue dates, never inferred release dates.
const path = 'data/catalog.toml'
const data = parse(await readFile(path, 'utf8'))
const baseline = parse(execFileSync('git', ['show', 'a187400:data/catalog.toml'], { encoding: 'utf8' }))
const works = (number) => data.works.find((work) => work.id === `work-${number}`)
const finding = (number, changes, status, issue_date, notes, urls, fields = {}) => {
  const work = works(number)
  const original = baseline.works.find((item) => item.id === work.id)
  work.original = { ...work.original, ...Object.fromEntries(['title', 'author', 'start', 'end', 'date_basis', 'magazine', 'magazine_label', 'issue_start', 'issue_end', 'chapter_count', 'collection'].map((field) => [field, original[field]])) }
  Object.assign(work, changes)
  work.debut = { status, issue_date, release_date: '', checked_at: '2026-12-13', notes, sources: urls }
  work.sources = { ...work.sources, debut_notes: urls, ...fields }
  if (status === 'issue_confirmed') Object.assign(work.sources, { start: urls.slice(0, 1), issue_start: urls.slice(0, 1), magazine_label: urls.slice(0, 1) }, fields)
}

const lala = 'https://prtimes.jp/main/html/rd/p/000001568.000046848.html'
const alice = works('018')
alice.debut.sources = [...new Set([...alice.debut.sources, lala])]
alice.debut.notes = 'LaLa創刊1976年9月号に第一話「空飛ぶ黄色いリンゴ」を掲載。白泉社公式発表が創刊日1976年7月28日を確認。原表の1月号を修正。'

for (const work of data.works.filter((item) => item.debut)) {
  const urls = work.debut.sources
  const number = work.id.slice(-3)
  const issue = number === '009' ? urls.slice(1) : number === '099' ? urls.slice(0, 1) : urls.slice(0, 1)
  const release = number === '018' ? [lala] : number === '053' ? urls.slice(1) : urls.slice(0, 1)
  work.sources = { ...work.sources, debut_notes: urls }
  if (['issue_confirmed', 'release_confirmed'].includes(work.debut.status)) {
    Object.assign(work.sources, { start: work.debut.release_date ? release : issue, issue_start: issue, magazine_label: issue })
  }
  if (work.debut.release_date) work.sources.release_date = release
}
works('006').sources.author = ['https://goido.himegimi.jp/comics/HC-20.html']
works('007').sources.title = ['https://www.suruga-ya.com/ja/product/502012841']
works('020').sources.collection = ['https://goido.himegimi.jp/comics/HC-177.html']
works('024').sources.collection = ['https://comich.vivian.jp/cr/ma/morikawa_kumi.php']
const watanabe = 'https://www.toshonoie.net/shojo/05_list/watanabe-works-list00.html'
finding('003', { start: '1969-01', issue_start: '1969年3号（1月26日号）' }, 'issue_confirmed', '1969-01-26', '作家作品目録で開始3号の号標日1月26日を確認。発売日は未確認であり、1969年1月の実売とは断定しない。', [watanabe, 'https://kotobank.jp/word/がらすの城-3225724'])
finding('025', { start: '1980-01', issue_start: '1980年1月号' }, 'issue_confirmed', '1980-01', 'サンコミックス収録版の初出表示の転記がSFマンガ大全集1980年1月号と記録。号標年月を記録し、発売日は未確認。', ['https://frostmoon.sakura.ne.jp/diary/archives/1743'])
const kimura = 'https://www.asahi-net.or.jp/~ud4i-ookb/kimura/works.html'
finding('026', { issue_start: '1980年6月号', chapter_count: '5', chapters: ['1980-06', '1980-08', '1980-11', '1981-01', '1981-03'].map((date, index) => ({ date, title: `第${index + 1}話`, sources: [kimura] })) }, 'issue_confirmed', '1980-06', '作家作品目録がmimi1980年6・8・11月号、1981年1・3月号の全5回を記録。各月は号標年月であり、発売日は未確認。', [kimura, 'https://kotobank.jp/word/海辺のかいん-696459'], { end: [kimura], chapter_count: [kimura] })
finding('027', { start: '1980-06', magazine_label: '週刊明星', issue_start: '1980年26号（6月29日号）' }, 'issue_confirmed', '1980-06-29', '作品目録が週刊明星1980年26号（6月29日号）〜31号、全6回を記録。原表の誌名「週間」を「週刊」に修正。号標日を実売日には採用しない。', [watanabe], { chapter_count: [watanabe], collection: [watanabe] })
data.magazines.find((magazine) => magazine.id === 'mag-19').label = '週刊明星'
const period = 'https://mangaseek.net/work/6859.html'
finding('030', { start: '1981-04', end: '1981-05', issue_start: '1981年4月号（前編）', issue_end: '1981年5月号（後編）', chapter_count: '2', chapters: [{ date: '1981-04', title: '前編', sources: [period] }, { date: '1981-05', title: '後編', sources: [period] }] }, 'issue_confirmed', '1981-04', 'mimi1981年4・5月号の前後編。原表の5月開始・6月終了を修正。データベースの別欄の2〜3月を発売日とは断定しない。実売日未確認。', [period], { end: [period], chapter_count: [period] })
const elliot = 'https://www.horie-nobuo.com/dozi/ttb/book/t26aki-11dai.html'
finding('031', { issue_start: '1981年9月号' }, 'issue_confirmed', '1981-09', '収録作品目録が初出「月刊セブンティーン1981年9月号」と明記。2001年の文庫版刊行と区別。実売日未確認。', [elliot], { collection: [elliot] })
finding('034', {}, 'partial', '1984-01', '作品・著者と1984年刊単行本を確認。原表の1984年1月号は独立した初出資料で未確認のため暫定保持。単行本発売日を初出日には使わない。', ['https://mangaseek.net/work/7031.html'])
const follow = 'https://note.com/sakatarai30/n/ncb7d298e225a'
finding('035', {}, 'partial', '1984-07', '「秋の蝶」収録とプチフラワー掲載の書評を確認。1984年7月号の独立確認と実売日は未了。原表を暫定保持。', [follow], { collection: [follow], magazine_label: [follow] })
for (const [id, label, group, frequency] of [
  ['mag-34', '月刊ASUKA', 'shojo', 'monthly'],
  ['mag-35', 'プチコミック', 'josei', 'monthly'],
  ['mag-36', 'ヤングキング', 'other', 'monthly'],
  ['mag-37', '別冊少女コミック', 'shojo', 'monthly'],
  ['mag-38', 'COMICアレ！', 'other', 'monthly'],
  ['mag-39', 'コミックFantasy', 'other', 'unknown'],
]) if (!data.magazines.some((magazine) => magazine.id === id)) data.magazines.push({ id, label, group, frequency })
finding('042', { start: '1986-03', magazine: 'mag-34', magazine_label: '月刊ASUKA', issue_start: '1986年3月号' }, 'issue_confirmed', '1986-03', '連載誌・開始号を二次資料で確認。原作は栗本薫、作画はいがらしゆみこ。原表の作者欄は作画名として保持。実売日と現物目次は引き続き確認。', ['https://en.wikipedia.org/wiki/The_Sword_of_Paros', 'https://manga.hamaken.site/ja/work/63436'])
finding('043', { start: '1986-04', magazine: 'mag-35', magazine_label: 'プチコミック', issue_start: '1986年4月号' }, 'issue_confirmed', '1986-04', 'デジタル大辞泉プラスがプチコミック1986年4月号開始と記録。原表の14巻は版の数え方を未確認のため保持。実売日未確認。', ['https://kotobank.jp/word/麒麟館ぐらふいていー-705049', 'https://ritsumei.repo.nii.ac.jp/record/8767/files/arck_2_komatsubara.pdf'])
finding('045', { start: '1987-01', magazine: 'mag-36', magazine_label: 'ヤングキング', issue_start: '1987年1月号' }, 'issue_confirmed', '1987-01', '1987年1〜4月号と1988年1〜4月号掲載の初出版を対象とする。2001年の大幅改稿版は初出には使わない。実売日未確認。', ['https://www.yominoma.jp/details/3390'])
const kiss = 'https://kotobank.jp/word/らヴあーずきす-746298'
finding('067', { start: '1995-04', magazine: 'mag-37', magazine_label: '別冊少女コミック', issue_start: '1995年4月号', chapter_count: '6' }, 'issue_confirmed', '1995-04', '別冊少女コミック1995年4月号〜1996年2月号。作品年譜に6回を記録。巻数は初版2巻と文庫1巻があるため原表の1巻を保持。実売日未確認。', [kiss, 'https://www.ne.jp/asahi/okumura/callenreese/yoshida/works.html'], { chapter_count: ['https://www.ne.jp/asahi/okumura/callenreese/yoshida/works.html'] })
const blue = 'https://bgm.tv/subject/30309'
finding('074', { start: '1996-01', magazine: 'mag-38', magazine_label: 'COMICアレ！', issue_start: '1996年1月号' }, 'issue_confirmed', '1996-01', 'COMICアレ！1996年1〜10月号。学術資料でも1996年同誌連載を確認。1995年12月2日という実売日候補は原資料未確認のため未採用。1997年単行本・2020年復刊の日付とは区別。', [blue, 'https://kansai-u.repo.nii.ac.jp/record/18291/files/KU-1100-20020325-02.pdf'])
const stairs = 'https://ja.wikipedia.org/wiki/ひみつの階段'
finding('082', { start: '1995-05', magazine: 'mag-39', magazine_label: 'コミックFantasy', issue_start: '12号（1995年5月刊）' }, 'issue_confirmed', '1995-05', '本編はコミックFantasy12号〜26号（1995〜1998年）。第12号の書誌年月は1995年5月。原表の1997年は単行本年。原表の終了2000年は追加編を含む可能性があり保持。月内の発売日は未確認。', [stairs, 'https://ja.wikipedia.org/wiki/コミックFantasy'], { start: [stairs, 'https://ja.wikipedia.org/wiki/コミックFantasy'], issue_start: [stairs, 'https://ja.wikipedia.org/wiki/コミックFantasy'] })

await writeFile(path, '# Issue labels and actual release dates are recorded separately.\n# Field sources support only the adjacent information.\n\n' + stringify(data))
console.log(`Researched: ${data.works.filter((work) => work.debut).length}; actual release date/month: ${data.works.filter((work) => work.debut?.release_date).length}`)
