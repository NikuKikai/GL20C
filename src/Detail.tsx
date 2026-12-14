import { ArrowUpRight, BookOpen, CalendarDays, X } from 'lucide-react'
import { assetUrl, flag } from './data'
import { useLocale } from './i18n'
import type { Locale } from './i18n'
import type { InformationField, Work } from './types'
import SourceLinks from './SourceLinks'
import AdultBadge from './AdultBadge'
import { collectionTitle, relatedLinkGroups } from './detailContent'

function formatIssueDate(dateStr: string, issueStr: string, fallbackDate: (v: string) => string, locale: Locale) {
  const issue = issueStr.trim()
  if (!issue) return fallbackDate(dateStr)
  if (/\d{4}/.test(issue)) return issue
  const year = dateStr.slice(0, 4)
  const formattedIssue = /^\d+(?:[、,／/・\-]\d+)*$/.test(issue)
    ? (locale === 'en' ? `No. ${issue}` : `${issue}号`)
    : issue
  if (!year) return formattedIssue
  return locale === 'en' ? `${year} ${formattedIssue}` : `${year}年${formattedIssue}`
}

function formatReleaseTag(releaseDate: string, issueRef: string, locale: Locale) {
  const parts = releaseDate.split('-')
  const [y, mRaw, dRaw] = parts
  const m = mRaw ? Number(mRaw) : 0
  const d = dRaw ? Number(dRaw) : 0
  const issueYearMatch = issueRef.match(/\d{4}/)
  const sameYear = issueYearMatch ? issueYearMatch[0] === y : false
  if (locale === 'en') {
    if (m && d) return sameYear ? `(on sale ${m}/${d})` : `(on sale ${y}-${mRaw}-${dRaw})`
    if (m) return sameYear ? `(on sale ${mRaw})` : `(on sale ${y}-${mRaw})`
    return `(on sale ${y})`
  }
  const suffix = locale === 'ja' ? '発売' : '发行'
  const yearPrefix = sameYear ? '' : `${y}年`
  if (m && d) return `(${yearPrefix}${m}月${d}日${suffix})`
  if (m) return `(${yearPrefix}${m}月${suffix})`
  return `(${y}年${suffix})`
}

export default function Detail({ work, onClose }: { work: Work; onClose: () => void }) {
  const { locale, t, date, chapter } = useLocale()
  const sources = (field: InformationField, label: string) => <SourceLinks urls={field === 'cover' ? [...work.sources?.cover || [], ...work.cover_source ? [work.cover_source] : []] : work.sources?.[field]} label={label} />
  const summary = work.summary.trim()
  const volumesText = work.volumes === '短' ? t('shortStory') : work.volumes ? `${work.volumes} ${t('volumeUnit')}` : t('unknown')
  const debutIssueText = formatIssueDate(work.debut?.issue_date || work.start, work.issue_start, date, locale)
  const releaseTag = work.debut?.release_date ? formatReleaseTag(work.debut.release_date, debutIssueText, locale) : ''
  const endIssueText = work.end ? formatIssueDate(work.end, work.issue_end, date, locale) : t('unknown')
  const debutGroups = [
    { label: t('magazine'), urls: work.sources?.magazine_label },
    { label: t('issueStart'), urls: work.sources?.issue_start },
    { label: t('firstAppearance'), urls: work.sources?.start },
    { label: t('releaseDate'), urls: work.sources?.release_date },
    { label: t('dateResearch'), urls: [...(work.sources?.debut_notes || []), ...(work.debut?.sources || [])] },
  ]
  const linkGroups = relatedLinkGroups(work.links)
  const linkLabels = { shop: t('shopLinks'), review: t('reviewLinks'), reference: t('referenceLinks') }

  return <article className="detail-back">
        <img className={`detail-ghost${work.cover_blur ? ' cover-blurred' : ''}`} src={assetUrl(work.cover)} alt="" />
        <button className="icon-button detail-close" onClick={onClose} aria-label={t('closeDetails')}><X size={21} /></button>
        <div className="detail-content">
          <header className="detail-heading"><span className="eyebrow">{work.id.replace('work-', 'NO. ')} / {date(work.start)}</span><h1 id="detail-title" lang="ja">{work.title}{sources('title', work.title)}<AdultBadge work={work} showSources /></h1><p lang="ja">{work.author}{sources('author', work.author)}</p></header>
          <div className="detail-grid">
            <div className={`detail-book${work.detail_image ? ' detail-book-full' : ''}`}><img className={work.cover_blur ? 'cover-blurred' : undefined} src={assetUrl(work.detail_image || work.cover)} alt={`${work.title} ${t('cover')}`} /><span>{work.cover_source ? work.cover_edition || t('cover') : t('missingCover')}{work.cover_source && sources('cover', t('cover'))}</span></div>
            <div className="detail-main">
              <dl className="metadata">
                <div>
                  <dt>{t('firstAppearance')}<SourceLinks groups={debutGroups} note={work.debut?.notes} label={t('firstAppearance')} /></dt>
                  <dd>
                    {work.magazine_label && <><span lang="ja">『{work.magazine_label}』</span><br /></>}
                    <span lang="ja">{debutIssueText}</span>{releaseTag && <> {releaseTag}</>}
                  </dd>
                </div>
                <div>
                  <dt>{t('end')}{sources('end', t('end'))}</dt>
                  <dd><span lang="ja">{endIssueText}</span></dd>
                </div>
                <div><dt>{t('volumes')}{sources('volumes', t('volumes'))}</dt><dd>{volumesText}</dd></div>
                <div><dt>{t('chapters')}{sources('chapter_count', t('chapters'))}</dt><dd>{work.chapter_count || t('unknown')}</dd></div>
              </dl>
              <div className="flag-list">{(['romance', 'protagonist'] as const).map((field) => <span key={field}>{t(field)}<b>{flag(work[field]) || '—'}</b>{sources(field, t(field))}</span>)}</div>
              {summary && <section><h2>{t('summary')}</h2><div className="detail-summary preserve-lines" lang="ja"><span>{summary}</span>{sources('summary', t('summary'))}</div></section>}
              {work.collection && <section><h2><BookOpen size={17} />{t('collection')}{sources('collection', t('collection'))}</h2><p lang="ja">{collectionTitle(work.collection)}</p></section>}
              {work.chapters.length > 0 && <section><h2><CalendarDays size={17} />{t('chapterDebuts')}</h2><ol className="chapter-list">{work.chapters.map((item, index) => <li key={`${item.date}-${index}`}><time>{date(item.release_date || item.date)}{!item.release_date && ` (${t('issueDate')})`}</time><span>{chapter(item.title)}<SourceLinks urls={item.sources} label={`${t('chapterDebuts')} ${date(item.release_date || item.date)}`} /></span></li>)}</ol></section>}
              {work.publication_details && !work.chapters.length && <section><h2>{t('publicationRecord')}{sources('publication_details', t('publicationRecord'))}</h2><p className="preserve-lines">{work.publication_details}</p></section>}
              {linkGroups.length > 0 && <section><h2>{t('links')}</h2>{linkGroups.map((group) => <div className="detail-link-group" key={group.category}><h3>{linkLabels[group.category]}</h3><div className="detail-links">{group.links.map((link) => <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label || new URL(link.url).hostname.replace(/^www\./, '')}<ArrowUpRight size={16} /></a>)}</div></div>)}</section>}
            </div>
          </div>
        </div>
      </article>
}
