import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { stringify } from 'smol-toml'

const source = process.argv[2]
if (!source) throw new Error('Usage: node scripts/import-markdown.mjs <source.md>')
const text = await readFile(source, 'utf8')
const rows = text.split(/\r?\n/).filter((line) => line.startsWith('|')).slice(2)
const groups = [
  { id: 'shojo', label: '少女漫画', color: '#b54472' },
  { id: 'josei', label: '女性漫画', color: '#277b6e' },
  { id: 'other', label: '其他', color: '#b57724' },
  { id: 'unknown', label: '待确认', color: '#687db0' },
]
const definitions = [
  ['月刊プリンセス', 'shojo', 'monthly'],
  ['デラックスマーガレット', 'shojo', 'unknown'],
  ['別冊少女フレンド', 'shojo', 'monthly'],
  ['ぶ～け', 'shojo', 'monthly'],
  ['プチフラワー', 'shojo', 'monthly'],
  ['月刊セブンティーン', 'shojo', 'monthly'],
  ['LaLa', 'shojo', 'monthly'],
  ['りぼん', 'shojo', 'monthly'],
  ['週刊マーガレット', 'shojo', 'weekly'],
  ['週刊セブンティーン', 'shojo', 'weekly'],
  ['週刊少女フレンド', 'shojo', 'weekly'],
  ['ザ・花とゆめ3/1号', 'shojo', 'unknown'],
  ['月刊mimi', 'shojo', 'monthly'],
  ['エレガンスイブ', 'josei', 'monthly'],
  ['OFFICE YOU', 'josei', 'monthly'],
  ['月刊「ヤングロゼ」', 'josei', 'monthly'],
  ['フィールヤング', 'josei', 'monthly'],
  ['SFマンガ大全集', 'other', 'unknown'],
  ['週間明星', 'other', 'weekly'],
  ['漫画アクションファミリー増刊「クレヨンしんちゃん特集号」', 'other', 'unknown'],
  ['フリーネ → anise', 'other', 'unknown'],
  ['コミック快楽天', 'other', 'monthly'],
  ['ミステリーJour', 'unknown', 'unknown'],
  ['主婦の友社', 'unknown', 'unknown'],
  ['主婦の友社?', 'unknown', 'unknown'],
  ['掲載誌不明', 'unknown', 'unknown'],
]
const magazines = definitions.map(([label, group, frequency], index) => ({
  id: `mag-${String(index + 1).padStart(2, '0')}`, label, group, frequency,
}))
const plain = (value) => value.replace(/<br\s*\/?\s*>/gi, '\n').trim()
const monthDate = (year, issue, magazine) => {
  if (!year) return ''
  const explicit = issue.match(/^(\d{1,2})月/)
  const monthly = magazine.frequency === 'monthly' && issue.match(/^(\d{1,2})(?:$|別冊)/)
  const month = Number((explicit || monthly)?.[1])
  return month >= 1 && month <= 12 ? `${year}-${String(month).padStart(2, '0')}` : year
}
const works = rows.map((line, index) => {
  const c = line.split('|').slice(1, -1).map((cell) => cell.trim())
  const [year, endYear, magazineLabel, issueStart, issueEnd, details, title, author, volumes, chapterCount, collection, summary, verified, scan, owned, read, romance, protagonist, adult, notes] = c
  const normalized = magazineLabel === '週刊マーガレット/Eleganceイブ' ? '週刊マーガレット' : magazineLabel || '掲載誌不明'
  const magazine = magazines.find((m) => m.label === normalized)
  if (!magazine) throw new Error(`Unknown magazine: ${normalized}`)
  const urls = [...new Set((`${summary}\n${notes}`).match(/https?:\/\/[^\s<>，,]+/g) || [])]
  const chapters = []
  for (const detail of plain(details).split('\n').filter(Boolean)) {
    const match = detail.match(/^'?(\d{2,4})\/(\d{1,2})\s*(.*)$/)
    if (match) {
      const y = match[1].length === 2 ? 1900 + Number(match[1]) : Number(match[1])
      chapters.push({ date: `${y}-${match[2].padStart(2, '0')}`, title: match[3] || `第 ${chapters.length + 1} 话` })
    }
  }
  if (!chapters.length && magazine.frequency === 'monthly' && /^\d{1,2}(?:\\\d{1,2})+$/.test(details)) {
    for (const month of details.split('\\')) chapters.push({ date: `${year}-${month.padStart(2, '0')}`, title: `第 ${chapters.length + 1} 话` })
  }
  return {
    id: `work-${String(index + 1).padStart(3, '0')}`, title, author,
    start: monthDate(year, issueStart, magazine), end: monthDate(endYear, issueEnd, magazine),
    date_basis: 'issue', magazine: magazine.id, magazine_label: magazineLabel,
    issue_start: issueStart, issue_end: issueEnd, volumes, chapter_count: chapterCount,
    collection, summary: plain(summary), notes: plain(notes), publication_details: plain(details),
    romance, protagonist, adult, verified, scan, owned, read,
    cover: `covers/work-${String(index + 1).padStart(3, '0')}.png`,
    cover_source: '', cover_image_url: '', links: urls, chapters,
  }
})
await mkdir('data', { recursive: true })
await writeFile('data/catalog.toml', '# Dates use issue year/month, not an inferred release day.\n# Empty dates and flags are unknown. Magazine groups are editable provisional classifications.\n\n' + stringify({ schema_version: 1, groups, magazines, works }))
console.log(`Imported ${works.length} works, ${magazines.length} magazine columns.`)
