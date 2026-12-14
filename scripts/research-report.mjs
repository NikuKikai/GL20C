import { loadCatalog } from './catalog.mjs'
import { readFile, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { parse } from 'smol-toml'

// The initial import is an immutable comparison point, independent of later commits.
const data = await loadCatalog()
const original = parse(execFileSync('git', ['show', 'a187400:data/catalog.toml'], { encoding: 'utf8' }))
const researched = data.works.filter((work) => work.debut)
const covers = data.works.filter((work) => work.cover_source)
const coverManifest = JSON.parse(await readFile('data/cover-sources.json', 'utf8'))
const updatedAt = [...researched.map((work) => work.debut.checked_at), ...coverManifest.map((cover) => cover.checked_at)].filter(Boolean).sort().at(-1)
const cell = (value) => String(value || '（空白）').replaceAll('|', '\\|').replaceAll('\n', ' ')
const link = (url, label = new URL(url).hostname.replace(/^www\./, '')) => `[${label}](${url})`
const fields = { title: '题名', author: '作者', start: '时间轴起点', end: '结束年月', magazine_label: '杂志', issue_start: '首载期次', issue_end: '终载期次', collection: '收录集', chapter_count: '话数', adult: 'R18' }
let changes = '# 与原表的差异\n\n核对日期：2026-12-13。对照初次导入提交 `a187400`；原 Markdown 未改动。这里列出全部已录入的差异，不把新补全的空白或号标／发行日口径变化视为原表错误。\n\n## 更正及需要注意的区别\n\n| 作品 | 原表 | 当前记录 | 依据与限制 |\n| --- | --- | --- | --- |\n'
const corrections = [
  ['006', 'りぼん；山岸凉子', 'りぼんコミック；山岸凉子', '纠正杂志名；作者仅规范字形。实际发行日仍未知。'],
  ['007', 'ふたりぼっち', 'ふたりぽっち', '题名的「ぼ」改为「ぽ」。'],
  ['018', '1976年1月号', '1976年9月创刊号，发行1976-07-28', '首载期次更正；发行日另有白泉社官方资料确认。'],
  ['022', '1979年4月号', '1979年11月号，发行1979-09-22', '4月号开始的是另一作品「フレッシュグリーンの季節」。'],
  ['027', '週間明星', '週刊明星', '纠正「週間」字样，开始26号原本正确。'],
  ['030', '1981年5月号开始；终载6号', '1981年4月号前编、5月号后编', '首载提早一个月；月份是号标，实际发行日尚未确认。'],
  ['082', '1997年开始；2000年结束', '1995年开始，12号书志为1995年5月', '本篇连载1995–1998；1997是单行本年。结束2000可能包括追加篇，暂保留，未直接改成1998。'],
  ['101', '2000年开始', '1998年4月号开始', '2000是单行本年；杂志实际发行日尚未确认。'],
  ['032', '杂志栏为主婦の友社；1983年', '月刊ギャルコミ1983年9月号前篇、11月号后篇', '出版社名与杂志名区分；已目视核对当年目录原页，实际发行日未确认。'],
  ['037', '1984年', '週刊セブンティーン1982年47号开始', '当年目录原页明确记载开始号；1984为单行本年。实际发行日未确认。'],
  ['038', '杂志栏为主婦の友社?；1985年', '月刊ギャルコミ1985年3月号，5月号续篇', '依据当年作家目录原页，实际发行日未确认。'],
  ['052', '1992年', 'ヤングロゼ1991年5月号', '1992是单行本年；初载期次目前依赖二次资料，待现物及实卖日复核。'],
  ['063', '作者：小野塚カホリ', '作者：亜麻木硅', '书籍资料明确标注漫画作者；1994年初出号仍未确认。'],
  ['076', '1996年', 'FEEL YOUNG1995年8月号', '1996是单行本年，杂志实际发行日未确认。'],
  ['081', '1997年', 'FEEL YOUNG1993年8月号', '词典与作品目录一致，1997是单行本年；实际发行日未确认。'],
  ['089', '電波ブギ1、2均归在1998年', '第1篇1998年3月号；第2篇2002年4月号', '合并条目以第一篇定位，第二篇在各话中单独注明；实际发行日未确认。'],
  ['093', '禁断の口づけ；1998年', '禁断のくちづけ；ザ・フレンド1997年春号', '讲谈社官方逐篇初出资料；1998是收录集刊行年。春号不推算成具体月份。'],
  ['098', '1999年', 'りぼん1998年3月号', '与同名和泉かねよし作品区分，1999是单行本年；实际发行日未确认。'],
  ['110', '年代不明', '受付のマリちゃん1996年Vol.03', '补全初载年份与卷号；Vol.03不推算成3月。'],
  ['111', '作者：江川広美', '作者：江川広実', '官方配信作者署名；初出时间仍不明。另两部同作者作品也作同样更正。'],
]
for (const [id, before, after, note] of corrections) {
  const work = data.works.find((item) => item.id === `work-${id}`)
  changes += `| ${work.title} | ${before} | ${after} | ${note} ${work.debut.sources.map((url) => link(url)).join('、')} |\n`
}
changes += '\n## 改用实际发行年月，期号本身没有被否定\n\n| 作品 | 原表时间 | 当前时间轴 | 杂志期次 | 发行证据 |\n| --- | --- | --- | --- | --- |\n'
for (const work of researched.filter((item) => item.debut.release_date)) {
  const before = original.works.find((item) => item.id === work.id)
  changes += `| ${work.title} | ${before.start} | ${work.debut.release_date} | ${cell(work.issue_start)} | ${(work.sources?.release_date || []).map((url) => link(url)).join('、')} |\n`
}
changes += '\n「美少女戦士セーラームーン」1992年2月号实际在1991年发行，「あずまんが大王」1999年2月号实际在1998年发行；这类跨年属于日期口径变化。后者目前仍依赖二次资料，待现物或出版社当时公告复核。\n\n## 所有字段变更（含补全与记法整理）\n\n空白栏补全、只补月份、数字期号补上年份等均收录于此，便于逐项复查。\n\n| 作品 | 字段 | 原表 | 当前 | 对应来源 |\n| --- | --- | --- | --- | --- |\n'
for (const work of data.works) {
  const before = original.works.find((item) => item.id === work.id)
  for (const [field, label] of Object.entries(fields)) {
    if (before[field] === work[field]) continue
    const sourceField = field === 'issue_end' ? 'end' : field
    const urls = work.sources?.[sourceField] || []
    changes += `| ${work.title} | ${label} | ${cell(before[field])} | ${cell(work[field])} | ${urls.map((url) => link(url)).join('、') || '待确认'} |\n`
  }
}
changes += '\n## 尚未改动的冲突及待核实项\n\n- 「従姉ヴァレリア」：原表7号与二次资料1号冲突，仍保留7号。\n- 「彼女たち」：原表14号与作品目录15号冲突，暂保留14号，待初刊目次确认。\n- 「Blue」：找到1995-12-02的实际发行日候选，但未查到原始依据，不采纳；暂按1996年1月号定位。\n- 「ひみつの階段」：结束年份与追加篇范围待确认；仍保留原表2000。\n- 「麒麟館グラフィティー」「ラヴァーズ・キス」：不同版本卷数不同，未据此修改原表卷数。\n- 「天井の下 4話」：原表针对第4话，按1999年3月号定位；系列首话1997年12月不用于覆盖该短篇的起点。\n- 「初恋 ～ういらぶ～」：原表年代不明，新找到作者介绍记载《アニース》2002年冬号、夏号；待现物核实，暂未改动世纪过滤。见[封面复查线索](collection-cover-research.md)。\n- 部分记录仅确认作品或收录集，原表的具体期号仍待查。完整状态见 [research.md](research.md)。\n'
await writeFile('data/changes.md', changes.replace('核对日期：2026-12-13', `记录更新日期：${updatedAt}`))

const status = { release_confirmed: '发行日／月有明确资料', issue_confirmed: '首载期次已核对；实卖日待查', partial: '部分线索；原表具体期次待复核', conflict: '来源冲突，保留原值', not_applicable: '非杂志初出' }
const counts = researched.reduce((result, work) => { result[work.debut.status] = (result[work.debut.status] || 0) + 1; return result }, {})
let report = `# 初出时间与封面核对\n\n核对日期：2026-12-13。范围内 ${researched.length} 部已逐项首轮检索，不表示全部初出信息已核实。${counts.release_confirmed || 0} 部有明确实际发行日或月份资料、${counts.issue_confirmed || 0} 部仅首载期次有依据、${counts.partial || 0} 部仅有部分线索、${counts.conflict || 0} 部存在冲突、${counts.not_applicable || 0} 部非杂志初出。封面共 ${covers.length} 张，版本分别标注。原表差异见 [changes.md](changes.md)。\n\n实际发行日与杂志号标日期分别记录；不根据刊期、提前月数、周刊期号或单行本出版日倒推实卖日。状态“首载期次已核对”不意味着实际发行日已知；二次资料仍需现物复核。第三批检索结果记录于 research-attempts.toml，关键词列表不是逐字查询日志。\n\n## 核对记录\n\n| ID | 作品 | 首载期次 | 实际发行日／月 | 状态 |\n| --- | --- | --- | --- | --- |\n`
for (const work of researched) report += `| ${work.id} | ${work.title} | ${cell(work.issue_start)} | ${work.debut.release_date || '—'} | ${status[work.debut.status]} |\n`
report += '\n## 逐项依据\n'
for (const work of researched) report += `\n### ${work.id} ${work.title}\n\n${work.debut.notes}\n\n${work.debut.sources.map((url) => `- ${link(url)}`).join('\n')}\n`
report += `\n## 封面\n\n累计${covers.length}张已审核书影，均不保证为初刊装帧。第三批新增15张；2026-12-14亚马逊批次新增35张，包含收录集、复刻、再版和Kindle版，见[亚马逊封面记录](amazon-cover-research.md)。随后按用户指定链接再补6张，详见[指定封面记录](user-cover-links.md)。本次按收录集复查缺图的34部，新增16部，范围包括駿河屋与まんだらけ，见[短篇集封面复查](collection-cover-research.md)。本批最大约100KiB。后续纠漏从既有关联资料及指定亚马逊商品补图，再逐项重查剩余12部并全部补入，见[纠漏复查](cover-recheck.md)。072和096新增收录集及对应来源。「ひとりぼっちのパンドラ」使用第2卷。已剔除LINE宣传横图及电商缺图占位，出版社失效图源改用同作品的配信书影。新增PNG限制320×448内、不放大。候选清单、来源和压缩结果见 cover-candidates.toml 与 cover-sources.json。\n\n| 作品 | 版本 | 封面来源 |\n| --- | --- | --- |\n`
for (const work of covers) report += `| ${work.title} | ${cell(work.cover_edition || '既有书影')} | ${link(work.cover_source)} |\n`
report += '\n## 待查队列\n\n'
for (const work of researched.filter((item) => ['partial', 'conflict'].includes(item.debut.status))) report += `- ${work.id} ${work.title}：${work.debut.notes}\n`
report += `\n尚缺封面${data.works.filter((work) => (!work.start || Number(work.start.slice(0, 4)) <= 2000) && !work.cover_source).length}部，保留独立透明PNG占位。实际发售日有明确资料的仍只有8部；其余需要初刊现物、当年发售公告或馆藏资料，不能视为补全完成。\n\n## 数据维护\n\n详情每个字段的问号只读取对应的 works.sources 字段，封面使用 cover_source；资料缺失时不添加无关的查证链接。各话来源使用 chapters.sources。手动更新数据后无需重新运行批量录入脚本。\n\n初次提交 a187400 保存固定对照基线；当前提交状态请查看 git log 和 git status，不在自动生成报告中推断。\n`
await writeFile('data/research.md', report.replace('核对日期：2026-12-13', `记录更新日期：${updatedAt}`))
console.log(`Wrote reports for ${researched.length} researched works and ${covers.length} covers.`)
