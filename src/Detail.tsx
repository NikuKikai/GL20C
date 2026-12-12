import { ArrowUpRight, BookOpen, CalendarDays, X } from 'lucide-react'
import { assetUrl, flag } from './data'
import { useLocale } from './i18n'
import type { Work } from './types'

function safeLink(value: string) {
  try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol) ? url.href : null } catch { return null }
}

export default function Detail({ work, onClose }: { work: Work; onClose: () => void }) {
  const { t, date, chapter } = useLocale()
  const summary = work.summary.replace(/https?:\/\/[^\s<>，,]+/g, '').replace(/^[,\s]+|[,\s]+$/g, '')
  const info = [
    [t('firstAppearance'), date(work.start) + (work.start.length > 4 && work.date_basis === 'issue' ? ` (${t('issueDate')})` : '')],
    [t('magazine'), work.magazine_label || t('unknown')],
    [t('issueStart'), work.issue_start || t('unknown')],
    [t('end'), work.end ? `${date(work.end)}${work.issue_end ? ` · ${work.issue_end}` : ''}` : t('unknown')],
    [t('volumes'), work.volumes === '短' ? t('shortStory') : work.volumes ? `${work.volumes} ${t('volumeUnit')}` : t('unknown')],
    [t('chapters'), work.chapter_count || t('unknown')],
  ]
  const links = [...new Set([...work.links, ...(work.cover_source ? [work.cover_source] : [])])].map(safeLink).filter((link): link is string => !!link)

  return <article className="detail-back">
        <img className="detail-ghost" src={assetUrl(work.cover)} alt="" />
        <button className="icon-button detail-close" onClick={onClose} aria-label={t('closeDetails')}><X size={21} /></button>
        <div className="detail-content">
          <header className="detail-heading"><span className="eyebrow">{work.id.replace('work-', 'NO. ')} / {date(work.start)}</span><h1 id="detail-title" lang="ja">{work.title}</h1><p lang="ja">{work.author}</p></header>
          <div className="detail-grid">
            <div className="detail-book"><img src={assetUrl(work.cover)} alt={`${work.title} ${t('cover')}`} /><span>{work.cover_source ? t('cover') : t('missingCover')}</span></div>
            <div className="detail-main">
              <dl className="metadata">{info.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
              <div className="flag-list">{[[t('romance'), work.romance], [t('protagonist'), work.protagonist], ['R18', work.adult]].map(([label, value]) => <span key={label}>{label}<b>{flag(value) || '—'}</b></span>)}</div>
              {summary && <section><h2>{t('summary')}</h2><p className="preserve-lines" lang="ja">{summary}</p></section>}
              {work.collection && <section><h2><BookOpen size={17} />{t('collection')}</h2><p lang="ja">{work.collection}</p></section>}
              {work.chapters.length > 0 && <section><h2><CalendarDays size={17} />{t('chapterDebuts')}</h2><ol className="chapter-list">{work.chapters.map((item, index) => <li key={`${item.date}-${index}`}><time>{date(item.date)}</time><span>{chapter(item.title)}</span></li>)}</ol></section>}
              {work.publication_details && !work.chapters.length && <section><h2>{t('publicationRecord')}</h2><p className="preserve-lines">{work.publication_details}</p></section>}
              {work.notes && <section><h2>{t('notes')}</h2><p className="preserve-lines" lang="ja">{work.notes}</p></section>}
              {links.length > 0 && <section><h2>{t('links')}</h2><div className="detail-links">{links.map((link) => <a key={link} href={link} target="_blank" rel="noreferrer">{new URL(link).hostname.replace(/^www\./, '')}<ArrowUpRight size={16} /></a>)}</div></section>}
            </div>
          </div>
        </div>
      </article>
}
