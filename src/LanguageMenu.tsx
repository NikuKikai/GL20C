import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { useLocale } from './i18n'
import type { Locale } from './i18n'

const languages: { id: Locale; label: string }[] = [
  { id: 'zh', label: '中文' },
  { id: 'en', label: 'English' },
  { id: 'ja', label: '日本語' },
]

export default function LanguageMenu() {
  const { locale, setLocale, t } = useLocale()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [])

  useEffect(() => {
    if (open) menu.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus()
  }, [open])

  const close = () => { setOpen(false); trigger.current?.focus() }

  return <div className="language-switch columns-control" ref={root} onKeyDown={(event) => {
    if (event.key === 'Escape' && open) { event.stopPropagation(); close() }
  }}>
    <button ref={trigger} className={`language-toggle${open ? ' selected' : ''}`} aria-label={t('language')} aria-haspopup="menu" aria-expanded={open} aria-controls={open ? 'language-menu' : undefined} onClick={() => setOpen(!open)} onKeyDown={(event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); setOpen(true) }
    }}>{languages.find((item) => item.id === locale)!.label}<ChevronDown size={14} aria-hidden="true" /></button>
    {open && <div ref={menu} id="language-menu" className="columns-popover language-popover" role="menu" aria-label={t('language')} onKeyDown={(event) => {
      const items = [...menu.current!.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]')]
      const current = items.indexOf(document.activeElement as HTMLButtonElement)
      const next = event.key === 'ArrowDown' ? (current + 1) % items.length : event.key === 'ArrowUp' ? (current - 1 + items.length) % items.length : event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : -1
      if (next >= 0) { event.preventDefault(); items[next].focus() }
      if (event.key === 'Tab') setOpen(false)
    }}>{languages.map((item) => <button className={`column-link${locale === item.id ? ' current-language' : ''}`} role="menuitemradio" aria-checked={locale === item.id} lang={item.id === 'zh' ? 'zh-CN' : item.id} key={item.id} onClick={() => { setLocale(item.id); close() }}><span>{item.label}</span><Check size={14} aria-hidden="true" style={{ visibility: locale === item.id ? 'visible' : 'hidden' }} /></button>)}</div>}
  </div>
}
