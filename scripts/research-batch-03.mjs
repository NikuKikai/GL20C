import { readFile, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { parse, stringify } from 'smol-toml'

// Record evidence limits explicitly; a searched work is not necessarily a verified debut.
const path = 'data/catalog.toml'
const data = parse(await readFile(path, 'utf8'))
const baseline = parse(execFileSync('git', ['show', 'a187400:data/catalog.toml'], { encoding: 'utf8' }))
const entries = []
function record(id, changes, status, issue_date, notes, urls, fields = []) {
  entries.push({ id: `work-${id}`, changes, status, issue_date, notes, urls, fields })
}
const seek = (id) => `https://mangaseek.net/work/${id}.html`
const puff = (year, page) => `https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_${year}.pdf#page=${page}`
const yano = 'https://tokami.hatenablog.com/entry/20160126/p1'
const milk = 'https://mixi.jp/view_bbs.pl?comm_id=226856&id=1415313'

for (const [id, label, group, frequency] of [
  ['mag-33', '月刊ギャルコミ', 'josei', 'monthly'],
  ['mag-40', 'セリエミステリー', 'josei', 'unknown'],
  ['mag-41', 'アップル花組', 'shojo', 'bimonthly'],
  ['mag-42', 'まんがジャパンダ', 'other', 'unknown'],
  ['mag-43', '受付のマリちゃん', 'other', 'unknown'],
  ['mag-44', 'COMICアリスくらぶ', 'other', 'unknown'],
  ['mag-45', '漫画ホットミルク', 'other', 'monthly'],
  ['mag-46', '美粋', 'josei', 'unknown'],
  ['mag-47', 'コミックガム', 'other', 'unknown'],
  ['mag-48', 'きみとぼく', 'shojo', 'monthly'],
  ['mag-49', 'コーラス', 'josei', 'unknown'],
  ['mag-50', 'ザ・フレンド', 'shojo', 'unknown'],
]) if (!data.magazines.some((magazine) => magazine.id === id)) data.magazines.push({ id, label, group, frequency })

record('012', {}, 'partial', '', '作品と作者は書誌・作家紹介で確認。原表の1973年28号開始は独立した初出目次が見つからず暫定保持。', ['https://bgm.tv/person/39080'])
record('016', {}, 'partial', '', '週刊セブンティーン掲載を確認。現在の電子配信レーベル「ホラーM」は初出誌とは扱わない。1974年31号開始と発売日は未確認。', ['https://www.yominoma.jp/details/5623', 'https://mediaarts-db.artmuseums.go.jp/id/C280150'], ['magazine_label'])
record('021', {}, 'partial', '', '1979年7月24日号の現物出品に掲載を確認。ただし途中の掲載号であり、原表の開始19号の根拠にはしない。実売日は未確認。', ['https://jp.mercari.com/item/m95784282484', 'https://mediaarts-db.artmuseums.go.jp/id/C280156'], ['magazine_label'])
record('028', {}, 'conflict', '1981', '原表は1981年14号開始、まんがseekは15〜35号と記録。独立した現物目次が未確認のため原表14号を保持し、15号を候補として記録。', [seek(108910)], ['magazine_label'])
record('029', { issue_start: '1981年33号（第1部）' }, 'issue_confirmed', '1981', '第1部は週刊マーガレット1981年33号開始。講談社収録作品の初出欄にも同じ番号があるが「秘話」名義のため、作品単体の目録とも照合。後続誌を開始誌と混同しない。実売日未確認。', [seek(381), 'https://www.kodansha.co.jp/comic/products/0000031587'], ['start', 'issue_start'])
record('032', { start: '1983-09', magazine: 'mag-33', magazine_label: '月刊ギャルコミ', issue_start: '1983年9月号（前編）', chapters: [{ date: '1983-09', title: '前編', sources: [puff('1983_1', 49)] }, { date: '1983-11', title: '後編', sources: [puff('1983_1', 49)] }] }, 'issue_confirmed', '1983-09', '当年の雑誌別リスト原頁（印刷頁170、PDF49頁）を目視確認。9月号「前」、11月号「後」。原表の主婦の友社は出版社名なので初出誌を月刊ギャルコミに修正。1984年は単行本年で、原表終了年は別エピソードの有無を未確認のため保持。実売日未確認。', [puff('1983_1', 49)], ['start', 'magazine_label', 'issue_start'])
record('033', {}, 'partial', '', '「できそこないの赤毛のアン」の著者と書誌は確認。対象短編の題名表記、1983年の初出誌・期次は未確認。類似題名から推測して修正しない。', [seek(3205)])
record('036', {}, 'partial', '', '対象短編の書評はあるが初出期次の独立確認は未了。原表のエレガンスイブ1984年9月号を暫定保持。', ['https://blog.livedoor.jp/yuri_amagasa/archives/50892471.html'])
record('037', { start: '1982', magazine: 'mag-10', magazine_label: '週刊セブンティーン', issue_start: '1982年47号' }, 'issue_confirmed', '1982', '1982年度の雑誌別リスト原頁（印刷頁107、PDF20頁）に週刊セブンティーン47号開始と明記。1984年は単行本年。週刊の47号を月に換算しない。実売日未確認。', [puff('1982', 20), 'https://manga.hamaken.site/en/work/39745'], ['start', 'magazine_label', 'issue_start'])
record('038', { start: '1985-03', magazine: 'mag-33', magazine_label: '月刊ギャルコミ', issue_start: '1985年3月号', chapters: [{ date: '1985-03', title: 'イブたちのバレンタイン', sources: [puff('1985_1', 12)] }, { date: '1985-05', title: '続・イブたちのバレンタイン', sources: [puff('1985_1', 12)] }] }, 'issue_confirmed', '1985-03', '1985年度作家別リスト原頁（印刷頁131、PDF12頁）を目視確認。3月号に本編、5月号に続編。原表の主婦の友社は出版社名で、初出誌はギャルコミ。実売日未確認。', [puff('1985_1', 12)], ['start', 'magazine_label', 'issue_start'])
record('040', {}, 'issue_confirmed', '1985-08', '1985年度作家別リスト原頁（印刷頁131、PDF12頁）にプチフラワー8月号と明記。原表の1985年8月を確認。単行本1986年とは区別し、実売日は未確認。', [puff('1985_1', 12), 'https://e-comi.shogakukan.co.jp/books/091786010000d0000000?rcmd=a3'], ['start', 'issue_start', 'magazine_label'])
record('041', {}, 'partial', '', '収録集「バッドコネクション」の著者は確認。対象短編の正確な題名と初出期次は独立資料を得られず、原表を保持。', [seek(3206)])
record('044', {}, 'partial', '', '小学館公式で作品と著者、続編関係を確認。電子書籍日付を初出には使わず、原表のプチフラワー1986年11月号を暫定保持。', ['https://shogakukan-comic.jp/book?jdcn=091787710000d0000000'])
record('046', {}, 'partial', '', 'SABEのゲーム原作漫画で、1988年12月刊の同名本が存在。ゲーム自体の発売年と混同しない。雑誌初出の有無・期次と実売日は未確認。', [seek(17227), 'https://ndlsearch.ndl.go.jp/search?cs=bib&from=0&q-author=%22S.+ABE%22&size=20'])
record('047', {}, 'partial', '1988', '京都精華大学の原画資料目録が「唇」1988年・ミステリーJourと記録。年と掲載誌は確認、開始号と実売日は未確認。', ['https://imrc.jp/report/research_report01.pdf#page=78'], ['start', 'magazine_label'])
record('048', { issue_start: '1989年11月号' }, 'issue_confirmed', '1989-11', 'Office YOU1989年11月号〜1990年1月号を作品目録で確認。原表の期間を維持。毎話の実売日は未確認。', [seek(4677)], ['start', 'issue_start', 'magazine_label', 'end'])
record('049', { collection: '奥浩哉短編集 赤' }, 'partial', '', '集英社公式目次で「好」全7編の収録を確認。「HEN」との関連も公式に明記。1989年の雑誌初出期次・実売日は未確認で、1999年の短編集発売日とは区別。', ['https://www.shueisha.co.jp/books/items/contents.html?jdcn=08X10000000028218400'], ['collection', 'author'])
record('050', {}, 'partial', '', '「花がたり」の単行本・電子書誌は存在するが、対象短編の1991年の初出期次は独立確認できていない。', ['https://www.cmoa.jp/search/author/4482/'])
record('054', { magazine: 'mag-41', magazine_label: 'アップル花組', issue_start: 'No.1', collection: '花のあるくらし' }, 'partial', '', '単行本初出表示の転記はアップル花組No.1、年は1992?と疑問符付き。巻号・収録集を記録し、原表の1992年は暫定保持。実売日未確認。', [yano], ['magazine_label', 'issue_start', 'collection'])
record('057', { magazine: 'mag-41', magazine_label: 'アップル花組', issue_start: '1993年 No.4', collection: '花のあるくらし' }, 'issue_confirmed', '1993', '単行本初出表示の転記がアップル花組1993年No.4と記録。No.4を4月とは扱わない。実売日未確認。', [yano], ['start', 'magazine_label', 'issue_start', 'collection'])
record('058', {}, 'partial', '', '1993年3月刊の富士美コミックス単行本を確認。ただし雑誌初出号・発売日は未確認なので書籍日付で原表を上書きしない。', ['https://bookmeter.com/authors/338442'])
record('060', { magazine: 'mag-41', magazine_label: 'アップル花組', issue_start: 'No.8', chapter_count: '8' }, 'issue_confirmed', '1993', '初出転記はアップル花組No.8、10〜13、15〜17、1993〜95年の8回。No.8を8月とは扱わない。1996年は単行本年。実売日未確認。', [yano], ['start', 'magazine_label', 'issue_start', 'chapter_count'])
record('061', { start: '1993-05', magazine: 'mag-08', magazine_label: 'りぼん', issue_start: '1993年5月号' }, 'issue_confirmed', '1993-05', 'MADB目次由来の一覧で1993年5月号巻頭の第1回を確認。5月1日という号標を実際の発売日として使わない。終載期次は4月号・6月号説があるため未変更。', ['https://morizaru.net/indexindex/work_graph.php?page=18&work_id=17007&year_from=1993&year_to=1995', seek(12831)], ['start', 'magazine_label', 'issue_start'])
record('062', {}, 'partial', '', '国立美術館メディア芸術データベースの単行本書誌で作者・作品を確認。原表の1993〜94年が雑誌初出期間かは未確認。', ['https://mediaarts-db.artmuseums.go.jp/id/C261560'])
record('063', { author: '亜麻木硅' }, 'partial', '', '2010 LINEARの書籍資料が漫画を亜麻木硅と明記。原表の小野塚カホリを修正。1996年4月25日の本は再版の可能性があり、1994年の雑誌初出の証拠にはしない。', ['https://www.suruga-ya.jp/product/detail/XA299'], ['author'])
record('065', {}, 'partial', '', '1994年4月の第1巻と10月の第2巻を確認。バーガーSCは書籍レーベルなので初出誌と断定しない。原表1994年の雑誌初出は未確認。', ['https://www.suruga-ya.jp/product/detail/503048967', 'https://www.honyaclub.com/shop/g/g11007248/'])
record('066', {}, 'partial', '1995', '文化庁の作家紹介が1995〜1996年を確認。明石版と後年の日和版を混同しない。原表の開始10号の独立確認・実売日は未了。', ['https://www.bunka.go.jp/j-mediaarts/archive/2016/assets/images/15/pdf/press_release_jp.pdf#page=5', 'https://chss.nuk.edu.tw/var/file/41/1041/img/981/903169688.pdf#page=5'], ['start'])
record('068', { start: '1995-10', magazine: 'mag-40', magazine_label: 'セリエミステリー', issue_start: '1995年10月号' }, 'issue_confirmed', '1995-10', 'デジタル大辞泉プラスはセリエミステリー1995年10月号〜1996年4月号と記録。実売日未確認。', ['https://kotobank.jp/word/はとしぇぷすと-3163467'], ['start', 'magazine_label', 'issue_start'])
record('069', {}, 'partial', '', '2021 SAYAKAの著者と2003年再版を確認。1995年の初版本・雑誌初出号は未確認。再版年月を初出へ流用しない。', ['https://books.rakuten.co.jp/rb/10054125/'], ['author'])
record('070', {}, 'partial', '', '1999年文庫版と2003年復刻版を確認。これらを原表1995年の雑誌初出の根拠には使わない。初出誌・号は未確認。', ['https://www.books.or.jp/book-details/9784829673881', 'https://www5f.biglobe.ne.jp/~Narisama/hayako.HTM'])
record('071', { start: '1995-06', issue_start: 'フリーネ 第1号（1995年6月15日号）' }, 'issue_confirmed', '1995-06-15', '創刊号目次転記で掲載を確認。1995年6月15日は号標・発行表示の可能性があるため実際の発売日には採用しない。1996年以降のanise移籍と区別。', ['https://lily.matrix.jp/yuri/index.cgi?page=フリーネ'], ['start', 'issue_start'])
record('075', {}, 'partial', '', '集英社刊Love Vibesと後年の合本を確認。合本のFEEL YOUNG表記だけから本作初出誌を推定しない。原表1996年の初出号は未確認。', ['https://ebookjapan.yahoo.co.jp/books/117336/A000043094/'])
record('076', { start: '1995-08', magazine: 'mag-17', magazine_label: 'フィールヤング', issue_start: '1995年8月号' }, 'issue_confirmed', '1995-08', '作品目録はFEEL YOUNG1995年8月号開始。原表1996年は単行本刊行年。実売日未確認で8月1日を発売日とは断定しない。', [seek(25939)], ['start', 'magazine_label', 'issue_start'])
record('077', { magazine: 'mag-42', magazine_label: 'まんがジャパンダ', issue_start: '1996年 No.4' }, 'issue_confirmed', '1996', '作品目録はまんがジャパンダ1996年No.4と記録。No.4を4月とは扱わない。収録集は原表の「かみさまお願い」を確認。実売日未確認。', [seek(19490)], ['start', 'magazine_label', 'issue_start', 'collection'])
record('080', {}, 'partial', '', '同名収録集の書評・書籍の存在を確認。2000年の単行本刊行を1996年の雑誌初出と混同しない。原表1996〜97年の開始号・実売日は未確認。', ['https://www.ishiyuri.com/entry/20081108/1226120367'])
record('081', { start: '1993-08', magazine: 'mag-17', magazine_label: 'フィールヤング', issue_start: '1993年8月号' }, 'issue_confirmed', '1993-08', 'デジタル大辞泉プラスと作品目録がFEEL YOUNG1993年8月号で一致。原表1997年は単行本刊行年。実売日未確認。', ['https://kotobank.jp/word/えんじぇるぶれす-698258', seek(25956)], ['start', 'magazine_label', 'issue_start'])
record('083', {}, 'partial', '', '単行本First kissの作者と出版社は確認。1997〜98年の雑誌初出期間・期号と実売日は未確認。', ['https://www.ishiyuri.com/entry/20071022/1193064590'])
record('084', { magazine: 'mag-46', magazine_label: '美粋' }, 'partial', '', '当時の読者記録が美粋掲載と明記。1999年単行本年とは区別。原表1997年開始の具体的な号は未確認。', ['https://blog.livedoor.jp/yuri_amagasa/archives/51429730.html'], ['magazine_label'])
record('085', { magazine: 'mag-44', magazine_label: 'COMICアリスくらぶ', issue_start: 'Vol.1', collection: 'STUDY AFTER SCHOOL' }, 'partial', '', '単行本初出表示の転記でCOMICアリスくらぶVol.1と確認。1997年12月は収録集刊行で、雑誌初出年は未確認。原表1997年を暫定保持し、後年のGIRL FRIENDSとは区別。', [milk], ['magazine_label', 'issue_start', 'collection'])
record('086', {}, 'partial', '', '2000年当時の書評で、のえるとモナミの物語がエスケープへ続くことを確認。1997年の雑誌初出期次は未確認。', ['https://hkimoto.sakura.ne.jp/archive/neko_r/nkr_db02.htm'])
record('087', {}, 'partial', '', '単行本書誌と著者は確認。1999年の単行本日付を1998年の対象短編の初出に使わない。雑誌初出・実売日は未確認。', ['https://www.netoff.co.jp/detail/0000940335/'])
record('088', {}, 'partial', '', '2003年刊単行本と作品を確認。原表1998年の連載開始号は未確認であり、単行本2003年を初出へ上書きしない。', ['https://fuyuri.seesaa.net/article/MilkMorinaga-Mare.html'])
record('089', { start: '1998-03', magazine: 'mag-45', magazine_label: '漫画ホットミルク', issue_start: '1998年3月号', collection: 'MILK SHELL', chapters: [{ date: '1998-03', title: '電波ブギ', sources: [milk, 'https://www.suruga-ya.jp/kaitori/kaitori_detail/ZMEU9803'] }, { date: '2002-04', title: '電波ブギ2', sources: [milk] }] }, 'issue_confirmed', '1998-03', '初出転記と現物目次で第1作は漫画ホットミルク1998年3月号。第2作はコミックメガキューブ2002年4月号で、2作とも1998年ではない。初出が2000年以前の第1作を残し続編は各話記録へ。実売日未確認。', [milk, 'https://www.suruga-ya.jp/kaitori/kaitori_detail/ZMEU9803'], ['start', 'magazine_label', 'issue_start', 'collection'])
record('090', { magazine: 'mag-46', magazine_label: '美粋' }, 'partial', '', '当時の読者記録が美粋掲載と明記。1999年2月は単行本書誌。原表1998年の開始号・実売日は未確認。', ['https://blog.livedoor.jp/yuri_amagasa/archives/51429730.html', 'https://www.kinokuniya.co.jp/f/dsg-01-9784872872859'], ['magazine_label'])
record('091', { magazine: 'mag-47', magazine_label: 'コミックガム' }, 'partial', '', '作品目録と当時の雑誌感想でコミックガム掲載を確認。1998年の第1話掲載号は未確認で、2001年単行本年とは区別。', [seek(27823), 'https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_2000_1.pdf#page=11'], ['magazine_label'])
record('092', { collection: 'Sweet & Bitter', chapter_count: '4' }, 'partial', '', '書評でSweet & Bitter収録の全4話と確認。1998年1月は収録集書誌で、対象4話の雑誌初出期次・実売日は未確認。', ['https://www.ishiyuri.com/entry/20081016/1224126889'], ['collection', 'chapter_count'])
record('094', { collection: 'DIVE' }, 'partial', '', '作品目録と復刊情報で中井芽菜「DIVE」収録を確認。初出誌・号と実売日は未確認。', [seek(17196), 'https://www.fukkan.com/fk/VoteDetail?no=20653'], ['collection'])
const ceiling = 'https://www.shodensha.co.jp/s-book/feel_comics/qta01.htm'
record('095', { start: '1999-03', magazine: 'mag-17', magazine_label: 'フィールヤング', issue_start: '1999年3月号（第4話）' }, 'issue_confirmed', '1999-03', '祥伝社公式初出欄はシリーズ第1〜4話を1997年12月、1998年8月、1999年1月・3月と列挙。原表の対象は「4話」なので第4話の1999年3月号へ定位し、シリーズ開始1997年へは変更しない。実売日未確認。', [ceiling], ['start', 'magazine_label', 'issue_start'])
record('096', { start: '1999-07', magazine: 'mag-17', magazine_label: 'フィールヤング', issue_start: '1999年7月号（読切版）' }, 'issue_confirmed', '1999-07', '同題の読切版はFEEL YOUNG1999年7月号。後の連載版は同年9月号からであり、原表の短編作品として読切版を対象とする。実売日未確認。', [seek(37927), seek(15481)], ['start', 'magazine_label', 'issue_start'])
record('097', {}, 'partial', '', '小野塚カホリの単行本dessinは1999年刊。表題短編の雑誌初出は未確認なので単行本年の一致だけで確認済みにはしない。', ['https://mediaarts-db.artmuseums.go.jp/id/C262148', 'https://mangal-db.com/manga/dessin'])
record('098', { start: '1998-03', magazine: 'mag-08', magazine_label: 'りぼん', issue_start: '1998年3月号' }, 'issue_confirmed', '1998-03', 'MADB由来目次と実物商品目次・作家年譜で藤井みほなの作品と確認。同名の和泉かねよし作品とは別。原表1999年は単行本年。実売日未確認。', ['https://indexindex.net/creator.php?creator_id=4925', 'https://jp.mercari.com/item/m85797313554', 'https://ameblo.jp/mahojin8/entry-12597533901.html'], ['start', 'magazine_label', 'issue_start'])
record('100', {}, 'partial', '', '2000年当時の書評で、リベルラの後続作品としてエスケープの単行本を確認。対象の雑誌開始号と実売日は未確認。', ['https://hkimoto.sakura.ne.jp/archive/neko_r/nkr_db02.htm'])
record('102', { start: '2000-06', magazine: 'mag-48', magazine_label: 'きみとぼく', issue_start: '2000年6月号', collection: 'ご主人様に甘いりんごのお菓子 1' }, 'issue_confirmed', '2000-06', '2000年度漫画家作品リストは「温室舞踏会」きみぼく6月号と記録。著者名OCRに誤りがあるため収録集の書評と著者名を照合。実売日未確認。', ['https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_2000_1.pdf#page=33', 'https://www.ishiyuri.com/entry/20071105/1194253658'], ['start', 'magazine_label', 'issue_start'])
record('103', { start: '2000-03', magazine_label: 'ザ・花とゆめ', issue_start: '2000年3月1日号', collection: 'ディアマイン 1' }, 'issue_confirmed', '2000-03-01', '当年作品目録と収録単行本情報でザ・花とゆめ3月1日号掲載を照合。3月1日は号標日で発売日としては未採用。ディアマイン本編とは別の収録短編。', ['https://www.meiji.ac.jp/manga/yonezawa_lib/pdf/puff_list_2000_1.pdf#page=22', 'https://manga.hamaken.site/en/work/5359'], ['start', 'magazine_label', 'issue_start', 'collection'])
data.magazines.find((magazine) => magazine.id === 'mag-12').label = 'ザ・花とゆめ'
record('104', {}, 'partial', '', '2000年刊と2002年刊の書籍情報が混在。初出誌・掲載号が未確認なので、後年の日付で範囲外にせず原表2000年を暫定保持。', ['https://d.hatena.ne.jp/keyword/へっぽこくん', 'https://www.maruzenjunkudo.co.jp/products/9784765906791'])
record('109', {}, 'partial', '', '書評で同名短編が「にくらしいあなたへ」に収録されていることを確認。収録集2000年を短編初出年とは扱わず、原表の年代不明を保持。', ['https://www.ishiyuri.com/entry/20081108/1226120367'], ['collection'])
record('110', { start: '1996', magazine: 'mag-43', magazine_label: '受付のマリちゃん', issue_start: '1996年 Vol.03' }, 'issue_confirmed', '1996', '作品目録は受付のマリちゃん1996年Vol.03と記録。まんがガウディ1996年11月号は再録であり初出と区別。Vol.03を3月とは扱わない。実売日未確認。', [seek(19493)], ['start', 'magazine_label', 'issue_start'])
record('111', { author: '江川広実' }, 'partial', '', '公式配信・著者作品一覧で筆名「江川広実」を確認し、原表の「広美」を修正。1995年の同名単行本はあるが、雑誌初出か書き下ろしか未確認のため年代不明を維持。', ['https://www.cmoa.jp/title/11967/', seek(1272)], ['author'])
for (const id of ['112', '113']) record(id, { author: '江川広実' }, 'partial', '', '著者公認の作品一覧で筆名「江川広実」と作品を確認し、原表の「広美」を修正。電子公開2016年は初出とは扱わず、原表の年代不明を保持。', ['https://r18.mangaz.com/authors/detail/333'], ['author'])

record('017', {}, 'partial', '', '電子書店の版元紹介で「愛のあらし」に対象短編「天使の園」が収録されることを確認。同じ本の表題作の初出と対象短編の初出は別で、原表の1975年6月25日号増刊は未確認。', ['https://ebookstore.sony.jp/title/00548172/'], ['collection'])
record('051', { collection: 'おだまり！ 秋里和国傑作集2' }, 'partial', '', '作品目録と収録本書誌で「おだまり！」収録を確認。1993年は同本の刊行年で、原表の初出1991年の裏付けには使わない。開始号・実売日は未確認。', [seek(56515), 'https://bgm.tv/subject/162902'], ['collection'])
record('052', { start: '1991-05', magazine: 'mag-16', magazine_label: '月刊「ヤングロゼ」', issue_start: '1991年5月号' }, 'issue_confirmed', '1991-05', '作家書誌はヤングロゼ1991年5月号〜1992年5月号初出と記録。1992年は単行本年。現物と実売日は今後再確認。', ['https://ja.wikipedia.org/wiki/岡崎京子', 'https://photomedliban.com/1991.html'], ['start', 'magazine_label', 'issue_start'])
for (const id of ['055', '056']) record(id, {}, 'partial', '', '書評で「綺麗」収録のGIRLS（前編）とイヴたちの午後（後編）の関係を確認。対象短編の雑誌初出年・号は未確認で原表1992年を保持。', ['https://blog.livedoor.jp/yuri_amagasa/archives/50350499.html'], ['collection'])
record('059', { magazine: 'mag-49', magazine_label: 'コーラス', issue_start: '1993年第2号' }, 'issue_confirmed', '1993', '1993年度の作家別リストに一条ゆかり「だからぼくはため息をつく」、コーラス2号、55頁と記録。番号を2月とは解釈しない。実売日未確認。', [puff('1993', 4)], ['start', 'magazine_label', 'issue_start'])
record('064', {}, 'partial', '', '国会図書館の書誌と書評で前後編2巻・1994年刊を確認。原表のヤングロゼ1994年1月号開始は独立した現物目次で未確認。既存各話年月は原表由来のまま保持。', ['https://ndlsearch.ndl.go.jp/books/R100000002-I000002360055', 'https://www.ishiyuri.com/entry/20080318/1205819436'])
record('072', {}, 'partial', '', '二次一覧に同題と1995年の記載はあるが、原表と独立した現物初出資料は特定できず。年・期次と実売日は未検証として原表を保持。', ['https://lily.matrix.jp/yuri/index.cgi?page=20世紀の百合漫画'])
record('073', { collection: 'デイト' }, 'partial', '', '読者の収録作品紹介で「デイト」収録を確認。後年の傑作選再録と区別し、原表1995年の雑誌初出号・実売日は未確認。', ['https://tricolour22.hatenablog.com/entry/2015/12/25/000800', seek(19478)], ['collection'])
record('078', { collection: '愚図な女ばかりじゃないぜ' }, 'partial', '', '収録作品紹介で「楽しい放課後」2編の収録を確認。1997年の単行本書誌は原表1996年の初出を証明しない。雑誌開始号・実売日は未確認。', ['https://tricolour22.hatenablog.com/entry/2015/12/25/000800', 'https://mangal-db.com/manga/guzu-na-onna-bakari-janaize'], ['collection'])
record('093', { title: '禁断のくちづけ', start: '1997', magazine: 'mag-50', magazine_label: 'ザ・フレンド', issue_start: '1997年春号' }, 'issue_confirmed', '1997', '講談社公式「いたみ」の作品別初出欄が1997年春号と明記。題名は「口づけ」ではなく「くちづけ」。1998年7月9日は収録単行本発売日であり雑誌初出ではない。春号を特定月には変換しない。実売日未確認。', ['https://www.kodansha.co.jp/comic/products/0000036484', 'https://comic-days.com/episode/10834108156639518713'], ['title', 'start', 'magazine_label', 'issue_start', 'collection'])

for (const entry of entries) {
  const work = data.works.find((item) => item.id === entry.id)
  const original = baseline.works.find((item) => item.id === entry.id)
  work.original = Object.fromEntries(['title', 'author', 'start', 'end', 'date_basis', 'magazine', 'magazine_label', 'issue_start', 'issue_end', 'chapter_count', 'collection'].map((field) => [field, original[field]]))
  Object.assign(work, entry.changes)
  work.debut = { status: entry.status, issue_date: entry.issue_date, release_date: '', checked_at: '2026-12-13', notes: entry.notes, sources: entry.urls }
  work.sources = { debut_notes: entry.urls, ...Object.fromEntries(entry.fields.map((field) => [field, entry.urls.slice(0, 1)])) }
}
// Unsuccessful searches are logged separately from sourced conclusions.
const attempts = entries.map((entry) => {
  const work = baseline.works.find((item) => item.id === entry.id)
  return { id: work.id, title: work.title, checked_at: '2026-12-13', search_terms: [work.title, work.author, ...(work.collection ? [work.collection] : [])], outcome: entry.status === 'issue_confirmed' ? 'issue_evidence_found' : entry.status === 'conflict' ? 'conflicting_evidence' : 'partial_evidence_only', notes: entry.notes }
})
const attemptPath = 'data/research-attempts.toml'
let previous = []
try { previous = parse(await readFile(attemptPath, 'utf8')).attempts } catch { /* This is the first search pass. */ }
const merged = new Map(previous.map((item) => [item.id, item]))
for (const attempt of attempts) merged.set(attempt.id, attempt)
await writeFile(attemptPath, '# Search outcomes are not claims that a debut date was verified.\n\n' + stringify({ attempts: [...merged.values()] }))
await writeFile(path, '# Issue labels and actual release dates are recorded separately.\n# Field sources support only the adjacent information.\n\n' + stringify(data))
console.log(`New sourced records: ${entries.length}; searched remaining works: ${attempts.length}; still without sourced debut records: ${data.works.filter((work) => !work.debut && (!work.start || Number(work.start.slice(0, 4)) <= 2000)).length}`)
