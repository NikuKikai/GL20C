import { CircleHelp } from 'lucide-react'
import { useLocale } from './i18n'

export function sourceUrls(values: string[] = []) {
  return [...new Set(values)].filter((value) => {
    try { return ['http:', 'https:'].includes(new URL(value).protocol) } catch { return false }
  })
}

export default function SourceLinks({ urls, label }: { urls?: string[]; label: string }) {
  const { t } = useLocale()
  const links = sourceUrls(urls)
  if (!links.length) return null
  return <span className="source-links">{links.map((url) => {
    const description = `${t('source')}: ${label} · ${new URL(url).hostname}`
    return <a className="source-link" key={url} href={url} target="_blank" rel="noreferrer" aria-label={description} title={description} onClick={(event) => event.stopPropagation()}><CircleHelp size={15} aria-hidden="true" /></a>
  })}</span>
}
