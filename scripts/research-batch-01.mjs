import { readFile, writeFile } from 'node:fs/promises'
import { parse, stringify } from 'smol-toml'

// Curated findings, not an automatic inference from issue numbering or book dates.
const findings = [
  ['001', {}, 'not_applicable', '', '', '貸本単行本「痛快漫画文庫46」。雑誌連載ではないため初出雑誌号・発売日は該当なし。原表の1957年は暫定保持。2006年復刻版の発売日を初出日には使わない。', ['https://ci.nii.ac.jp/ncid/BA80036920', 'https://www.shogakukan.co.jp/books/77803023']],
  ['002', { magazine: 'mag-08', magazine_label: 'りぼん', issue_start: '1963年5月号 別冊付録', start: '1963-05' }, 'issue_confirmed', '1963-05', '', '1963年5月号付録版を対象とする。同名の貸本単行本とは描き直しの別版。実際の発売月日は未確認。', ['https://www.meiji.ac.jp/manga/yonezawa_lib/exh_shoujomanga/gallery.html']],
  ['003', { issue_start: '1969年3号' }, 'issue_confirmed', '1969', '', '連載開始号を確認。3号を3月とは解釈しない。実際の発売月日は未確認。', ['https://kotobank.jp/word/がらすの城-3225724']],
  ['004', {}, 'issue_confirmed', '1970-11', '', 'デラックスマーガレット昭和45年11月冬の号。1978年の単行本刊行と区別。実際の発売月日は未確認。', ['https://tokami.hatenablog.com/entry/20100718/p1']],
  ['005', { magazine: 'mag-28', magazine_label: '漫画アクション', issue_start: '1971年9月2日号', start: '1971-09' }, 'issue_confirmed', '1971-09-02', '', '作者公式の作品情報で初出誌と開始号を確認。9月2日は号標日であり、発売日としては採用しない。', ['https://kamimurakazuo.com/book/maria/']],
  ['006', { author: '山岸凉子', magazine: 'mag-27', magazine_label: 'りぼんコミック', issue_start: '1971年2月号' }, 'issue_confirmed', '1971-02', '', '原表の「りぼん」を「りぼんコミック」に修正。古書店の1971/02/01は号標日との区別がつかないため実売日には採用しない。', ['https://mangaseek.net/work/61301.html', 'https://frostmoon.sakura.ne.jp/diary/archives/5394', 'https://www.suruga-ya.jp/product/detail/ZNAWO29690']],
  ['007', { title: 'ふたりぽっち' }, 'issue_confirmed', '1971', '', '題名は「ふたりぽっち」。原表の濁点を半濁点に修正。週刊マーガレット1971年23〜27号。1971/10/20は単行本の日付であり初出には使わない。実際の発売月日は未確認。', ['https://reigh23.blog24.fc2.com/blog-entry-77.html', 'https://www.suruga-ya.com/ja/product/502012841']],
  ['008', { issue_start: '1972年7月号 別冊付録' }, 'issue_confirmed', '1972-07', '', '付録の現物商品情報で掲載号を確認。商品欄の1972/07/01は実売日と断定しない。', ['https://www.suruga-ya.jp/product/detail/WO11107']],
  ['009', { start: '1972-04', issue_start: '1972年21号（5月21日号）' }, 'release_confirmed', '1972-05-21', '1972-04', '集英社公式の連載期間が1972年4月開始と明記。号標の5月21日と実売月を区別。日までは確認できていない。', ['https://www.shueisha.co.jp/pickup/10362/', 'https://mangaseek.net/work/562.html', 'https://teapot.lib.ocha.ac.jp/record/40849/files/p.26-33.pdf']],
  ['010', {}, 'partial', '1973', '', '作品と1973年掲載は独立資料で確認。原表の開始21号については現物目次・発売日を引き続き確認する。', ['https://mangaseek.net/work/66692.html']],
  ['011', { issue_start: '1973年33号' }, 'issue_confirmed', '1973', '', '作家作品リストと小学館デジタル大辞泉プラスが開始33号で一致。実際の発売月日は未確認。', ['https://blog-imgs-174.fc2.com/s/a/t/satonakamachiko/20240501121749d31.html', 'https://kotobank.jp/word/ありえすの乙女たち-693227']],
  ['013', { issue_start: '1973年50号' }, 'issue_confirmed', '1973', '', '明治大学米沢嘉博記念図書館の展示資料が1973年50号開始と明記。実際の発売月日は未確認。', ['https://www.meiji.ac.jp/manga/yonezawa_lib/archives/exh-kaikimanga/exh-kaikimanga_archive_0.html']],
  ['014', {}, 'conflict', '1974', '', '原表の7号とBangumiの1号が不一致。同名短編と後続編を含む単行本の混同が疑われるが、確定資料がないため原表の7号を暫定保持。発売月は推定しない。', ['https://bgm.tv/subject/360111', 'https://eshita.jp/comics/shueisha/stc001/index.html']],
  ['015', {}, 'issue_confirmed', '1974', '', '1974年12号開始を確認。12号を12月とは解釈しない。実際の発売月日は未確認。', ['https://www.yominoma.jp/details/544', 'https://www.cdjapan.co.jp/product/PIBA-3140']],
  ['018', { start: '1976-07', issue_start: '1976年9月号（創刊号）' }, 'release_confirmed', '1976-09', '1976-07-28', 'LaLaは1976年9月号が創刊号。原表の1月号ではない。期次目次の「Date on sale」を採用。第一話は「空飛ぶ黄色いリンゴ」。', ['https://comich.vivian.jp/mg/lala/1976/lala197609.php', 'https://mangaseek.net/work/6880.html', 'https://ndlsearch.ndl.go.jp/books/R100000002-I000000029087']],
  ['019', {}, 'partial', '1976', '', '1976年プリンセス掲載は確認できるが、4月号の目次だけでは開始号と断定できない。開始号・発売日は未確認。', ['https://www.yominoma.jp/details/8126', 'https://jp.mercari.com/shops/product/2JQbPodSSiFSHTrJVf3axR']],
  ['020', { start: '1978-05', issue_start: '1978年7月号', collection: 'フレッシュグリーンの季節' }, 'release_confirmed', '1978-07', '1978-05-24', '期次目次で作品と明示された発売日を確認。収録短編集は別作品の表題。', ['https://comich.vivian.jp/mg/lala/1978/lala197807.php', 'https://comich.vivian.jp/cr/sa/shino_yukiko.php', 'https://manba.co.jp/themes/161662']],
  ['022', { start: '1979-09', issue_start: '1979年11月号' }, 'release_confirmed', '1979-11', '1979-09-22', '原表の1979年4月号は「フレッシュグリーンの季節」の開始号。対象作「アルトの声の少女」第一話は同年11月号。期次目次の発売日を採用。', ['https://comich.vivian.jp/mg/lala/1979/lala197911.php', 'https://comich.vivian.jp/cr/sa/shino_yukiko.php']],
  ['023', {}, 'issue_confirmed', '1979-08', '', '単行本初出表示の転記と作品リストで1979年8月号を確認。実際の発売月日は未確認。', ['https://www.ne.jp/asahi/workshop/ginkichi/list1.html', 'https://leonocusto.blog66.fc2.com/blog-entry-573.html']],
  ['024', { start: '1979-06', issue_start: '1979年8月号', collection: 'レヴァンテの黒太子' }, 'release_confirmed', '1979-08', '1979-06-23', '期次目次の発売日を採用。初出表記は「スキャンダル・ムーンは夜の夢」、ヴァレンチーノシリーズ第1作。', ['https://comich.vivian.jp/mg/lala/1979/lala197908.php', 'https://comich.vivian.jp/cr/ma/morikawa_kumi.php']],
  ['039', { start: '1985-03', issue_start: '1985年5月号' }, 'release_confirmed', '1985-05', '1985-03-23', '第一話「花冷え」の掲載号と期次目次の発売日を確認。', ['https://comich.vivian.jp/mg/lala/1985/lala198505.php', 'https://comich.vivian.jp/cr/ya/yoshida_akimi.php']],
  ['053', { start: '1991-12', magazine: 'mag-29', magazine_label: 'なかよし', issue_start: '1992年2月号' }, 'release_confirmed', '1992-02', '1991-12-28', '講談社公式が初出1992年2月号を確認。大学の査読付き作品解説が実際の開始日1991-12-28を記載。原表の1992年から実売年へ修正。', ['https://www.kodansha.co.jp/comic/products/0000041607', 'https://omc.obta.al.uw.edu.pl/myth-survey/item-export/1404']],
  ['079', { start: '1996-09', magazine: 'mag-30', magazine_label: 'ちゃお', issue_start: '1996年9月号（本編）' }, 'issue_confirmed', '1996-09', '', '本編第一話は1996年9月号。6月号は「バラの刻印 少女革命ウテナ序章」で、本編との混同を避けて別記。実際の発売月日は未確認。', ['https://mangaseek.net/work/21428.html', 'https://mangaseek.net/work/21429.html']],
  ['099', { start: '1998-12', magazine: 'mag-31', magazine_label: '月刊コミック電撃大王', issue_start: '1999年2月号' }, 'release_confirmed', '1999-02', '1998-12-18', '日本語Wikipediaが号標年月と実際の発売日を区別して記載。初出号現物・出版社の当時予告での再確認は今後の課題。', ['https://ja.wikipedia.org/wiki/あずまんが大王', 'https://shogakukan-comic.jp/book?isbn=9784091216953']],
  ['101', { start: '1998-04', magazine: 'mag-32', magazine_label: 'YOUNG YOU', issue_start: '1998年4月号' }, 'issue_confirmed', '1998-04', '', '作家作品年譜は前編を1998年4月号と記録。原表の2000年は単行本刊行年。実際の発売月日は未確認。', ['https://www.aiwil.com/~ttl/haruno-alljobs.html', 'https://mangal-db.com/manga/piet']],
]

const path = 'data/catalog.toml'
const data = parse(await readFile(path, 'utf8'))
for (const [id, label, group, frequency] of [
  ['mag-27', 'りぼんコミック', 'shojo', 'monthly'],
  ['mag-28', '漫画アクション', 'other', 'weekly'],
  ['mag-29', 'なかよし', 'shojo', 'monthly'],
  ['mag-30', 'ちゃお', 'shojo', 'monthly'],
  ['mag-31', '月刊コミック電撃大王', 'other', 'monthly'],
  ['mag-32', 'YOUNG YOU', 'josei', 'monthly'],
]) if (!data.magazines.some((magazine) => magazine.id === id)) data.magazines.push({ id, label, group, frequency })

for (const [number, changes, status, issue_date, release_date, notes, sources] of findings) {
  const work = data.works.find((item) => item.id === `work-${number}`)
  if (work.debut) continue
  work.original = Object.fromEntries(['title', 'author', 'start', 'date_basis', 'magazine', 'magazine_label', 'issue_start'].map((key) => [key, work[key]]))
  Object.assign(work, changes)
  work.date_basis = release_date ? 'release' : status === 'not_applicable' ? 'book' : 'issue'
  work.debut = { status, issue_date, release_date, checked_at: '2026-12-13', notes, sources }
}
await writeFile(path, '# Issue labels and actual release dates are recorded separately.\n# Timeline start uses release month when verified; otherwise it retains an explicitly labeled provisional date.\n\n' + stringify(data))
console.log(`Recorded ${findings.length} researched works; ${findings.filter((item) => item[4]).length} release dates/months.`)
