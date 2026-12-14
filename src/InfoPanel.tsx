import { useState } from 'react'
import { ArrowUpRight, Globe, Info, Mail, X } from 'lucide-react'
import { parse } from 'smol-toml'
import raw from '../data/profile.toml?raw'
import { assetUrl } from './data'
import { useLocale } from './i18n'

interface Profile { nickname: string; nickname_en?: string; avatar: string; email: string; homepage: string; twitter: string }
const profile = parse(raw) as unknown as Profile

export default function InfoPanel() {
  const { locale, t } = useLocale()
  const nickname = locale === 'en' ? profile.nickname_en || profile.nickname : profile.nickname
  const [open, setOpen] = useState(false)

  return <>
    <button className={`icon-button${open ? ' selected' : ''}`} popoverTarget="site-info" aria-label={t('aboutProject')} aria-expanded={open} aria-controls="site-info"><Info size={18} /></button>
    <div id="site-info" className="site-info" popover="auto" role="dialog" aria-labelledby="site-info-title" onToggle={(event) => setOpen(event.currentTarget.matches(':popover-open'))}>
      <div className="site-info-heading"><h2 id="site-info-title">{t('aboutProject')}</h2><button className="icon-button" popoverTarget="site-info" popoverTargetAction="hide" aria-label={t('closeInfo')}><X size={18} /></button></div>
      <div className="site-info-profile">
        <img src={assetUrl(profile.avatar)} alt={nickname} width={64} height={64} draggable={false} />
        <div><strong>{nickname}</strong>{profile.email && <a className="site-info-email" href={`mailto:${profile.email}`}><Mail size={14} aria-hidden="true" />{profile.email}</a>}</div>
      </div>
      <nav className="site-info-links" aria-label={t('profileLinks')}>
        <a href={profile.homepage} target="_blank" rel="noreferrer"><Globe size={15} aria-hidden="true" />{t('homepage')}<ArrowUpRight size={14} aria-hidden="true" /></a>
        <a href={profile.twitter} target="_blank" rel="noreferrer">Twitter<ArrowUpRight size={14} aria-hidden="true" /></a>
      </nav>
      <p className="site-info-notice">{t('constructionNotice')}</p>
    </div>
  </>
}
