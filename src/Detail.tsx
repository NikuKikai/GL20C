import { ArrowUpRight, BookOpen, CalendarDays, X } from 'lucide-react'
import { assetUrl, flag } from './data'
import { useLocale } from './i18n'
import type { InformationField, Work } from './types'
import SourceLinks from './SourceLinks'

function safeLink(value: string) {
  try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol) ? url.href : null } catch { return null }
}

export default function Detail({ work, onClose }: { work: Work; onClose: () => void }) {
  const { t, date, chapter } = useLocale()
  const sources = (field: InformationField, label: string) => <SourceLinks urls={field === 'cover' ? [...work.sources?.cover || [], ...work.cover_source ? [work.cover_source] : []] : work.sources?.[field]} label={label} />
  const summary = work.summary.replace(/https?:\/\/[^\s<>，,]+/g, '').replace(/^[,\s]+|[,\s]+$/g, '')
  const info: [InformationField, string, string][] = [
    ['start', t('firstAppearance'), date(work.start) + (work.start.length > 4 && work.date_basis === 'issue' ? ` (${t('issueDate')})` : '')],
    ['release_date', t('releaseDate'), work.debut?.status === 'not_applicable' ? t('notApplicable') : work.debut?.release_date ? date(work.debut.release_date) : t('unknown')],
    ['magazine_label', t('magazine'), work.magazine_label || t('unknown')],
    ['issue_start', t('issueStart'), work.issue_start || t('unknown')],
    ['end', t('end'), work.end ? `${date(work.end)}${work.issue_end ? ` · ${work.issue_end}` : ''}` : t('unknown')],
    ['volumes', t('volumes'), work.volumes === '短' ? t('shortStory') : work.volumes ? `${work.volumes} ${t('volumeUnit')}` : t('unknown')],
    ['chapter_count', t('chapters'), work.chapter_count || t('unknown')],
  ]
  const links = [...new Set([...work.links, ...work.debut?.sources || [], ...(work.cover_source ? [work.cover_source] : [])])].map(safeLink).filter((link): link is string => !!link)

  return <article className="detail-back">
        <img className="detail-ghost" src={assetUrl(work.cover)} alt="" />
        <button className="icon-button detail-close" onClick={onClose} aria-label={t('closeDetails')}><X size={21} /></button>
        <div className="detail-content">
          <header className="detail-heading"><span className="eyebrow">{work.id.replace('work-', 'NO. ')} / {date(work.start)}</span><h1 id="detail-title" lang="ja">{work.title}{sources('title', work.title)}</h1><p lang="ja">{work.author}{sources('author', work.author)}</p></header>
          <div className="detail-grid">
            <div className="detail-book"><img src={assetUrl(work.cover)} alt={`${work.title} ${t('cover')}`} /><span>{work.cover_source ? work.cover_edition || t('cover') : t('missingCover')}{work.cover_source && sources('cover', t('cover'))}</span></div>
            <div className="detail-main">
              <dl className="metadata">{info.map(([field, label, value]) => <div key={field}><dt>{label}</dt><dd>{value}{sources(field, label)}</dd></div>)}</dl>
              <div className="flag-list">{(['romance', 'protagonist', 'adult'] as const).map((field) => <span key={field}>{field === 'adult' ? 'R18' : t(field)}<b>{flag(work[field]) || '—'}</b>{sources(field, field === 'adult' ? 'R18' : t(field))}</span>)}</div>
              {summary && <section><h2>{t('summary')}</h2><p className="preserve-lines" lang="ja">{summary}{sources('summary', t('summary'))}</p></section>}
              {work.collection && <section><h2><BookOpen size={17} />{t('collection')}</h2><p lang="ja">{work.collection}{sources('collection', t('collection'))}</p></section>}
              {work.debut && <section><h2>{t('dateResearch')}</h2><p className="preserve-lines" lang="ja">{work.debut.notes}{sources('debut_notes', t('dateResearch'))}</p></section>}
              {work.chapters.length > 0 && <section><h2><CalendarDays size={17} />{t('chapterDebuts')}</h2><ol className="chapter-list">{work.chapters.map((item, index) => <li key={`${item.date}-${index}`}><time>{date(item.release_date || item.date)}{!item.release_date && ` (${t('issueDate')})`}</time><span>{chapter(item.title)}<SourceLinks urls={item.sources} label={`${t('chapterDebuts')} ${date(item.release_date || item.date)}`} /></span></li>)}</ol></section>}
              {work.publication_details && !work.chapters.length && <section><h2>{t('publicationRecord')}</h2><p className="preserve-lines">{work.publication_details}{sources('publication_details', t('publicationRecord'))}</p></section>}
              {work.notes && <section><h2>{t('notes')}</h2><p className="preserve-lines" lang="ja">{work.notes}{sources('notes', t('notes'))}</p></section>}
              {links.length > 0 && <section><h2>{t('links')}</h2><div className="detail-links">{links.map((link) => <a key={link} href={link} target="_blank" rel="noreferrer">{new URL(link).hostname.replace(/^www\./, '')}<ArrowUpRight size={16} /></a>)}</div></section>}
            </div>
          </div>
        </div>
      </article>
}
