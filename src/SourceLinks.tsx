import { useEffect, useRef } from 'react'
import { ArrowUpRight, CircleHelp } from 'lucide-react'
import { useLocale } from './i18n'

export interface SourceGroup {
  label: string
  urls?: string[]
}

export function sourceUrls(values: string[] = []) {
  return [...new Set(values)].filter((value) => {
    try { return ['http:', 'https:'].includes(new URL(value).protocol) } catch { return false }
  })
}

export default function SourceLinks({ urls, groups, note, label }: { urls?: string[]; groups?: SourceGroup[]; note?: string; label: string }) {
  const { t } = useLocale()
  const ref = useRef<HTMLDetailsElement>(null)

  const resolvedGroups = groups
    ? groups.map((g) => ({ label: g.label, urls: sourceUrls(g.urls) })).filter((g) => g.urls.length > 0)
    : (() => {
        const list = sourceUrls(urls)
        return list.length ? [{ label, urls: list }] : []
      })()
  const cleanNote = note?.trim() || ''

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onPointerDown = (event: PointerEvent) => {
      if (el.open && !el.contains(event.target as Node)) el.open = false
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && el.open) {
        event.stopPropagation()
        el.open = false
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  if (!resolvedGroups.length && !cleanNote) return null
  const description = `${t('source')}: ${label}`

  return <details className="source-popover-wrap" ref={ref} onClick={(event) => event.stopPropagation()}>
    <summary className="source-link" aria-label={description} title={description}><CircleHelp size={14} aria-hidden="true" /></summary>
    <div className="source-popover" role="region" aria-label={description}>
      <div className="source-popover-title">{label}</div>
      {cleanNote && <p className="source-popover-note preserve-lines" lang="ja">{cleanNote}</p>}
      {resolvedGroups.map((group) => <div className="source-popover-group" key={group.label}>
        {resolvedGroups.length > 1 && <span className="source-popover-label">{group.label}</span>}
        <ul>
          {group.urls.map((url) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{new URL(url).hostname.replace(/^www\./, '')}<ArrowUpRight size={13} aria-hidden="true" /></a></li>)}
        </ul>
      </div>)}
    </div>
  </details>
}
