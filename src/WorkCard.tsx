import { useRef } from 'react'
import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { assetUrl } from './data'
import type { PositionedWork } from './layout'
import type { Work } from './types'
import { useCardExpansion } from './useCardExpansion'
import { useLocale } from './i18n'
import Detail from './Detail'
import AdultBadge from './AdultBadge'

interface Props {
  position: PositionedWork
  cardWidth: number
  cardHeight: number
  cardScale: number
  active: boolean
  faded: boolean
  expanded: boolean
  closing: boolean
  rotating: boolean
  zIndex: number
  onHover: (id: string | null) => void
  onOpen: (work: Work) => void
  onClose: () => void
  onClosed: () => void
  onProgress: (progress: number) => void
}

export default function WorkCard({ position, cardWidth, cardHeight, cardScale, active, faded, expanded, closing, rotating, zIndex, onHover, onOpen, onClose, onClosed, onProgress }: Props) {
  const { work, x, y, color } = position
  const { date } = useLocale()
  const ref = useRef<HTMLDivElement>(null)
  const capture = useCardExpansion(ref, expanded, closing, onClosed, onProgress)
  const activate = () => { if (!expanded && !rotating) { capture(); onOpen(work) } }
  return <div
    ref={ref} role={expanded ? 'dialog' : 'button'} tabIndex={0} draggable={expanded ? undefined : false} popover={expanded ? 'manual' : undefined} data-ui={expanded ? true : undefined} data-work-id={work.id}
    aria-modal={expanded ? true : undefined} aria-labelledby={expanded ? 'detail-title' : undefined}
    className={`work-card ${active ? 'active' : ''} ${faded && !expanded ? 'faded' : ''} ${expanded ? 'expanded' : ''} ${work.cover_source ? 'has-cover' : 'placeholder'}`}
    style={{ '--group-color': color, '--card-scale': cardScale, left: expanded ? undefined : x, top: expanded ? undefined : y, width: expanded ? undefined : cardWidth, height: expanded ? undefined : cardHeight, zIndex: active && !rotating ? 500 : zIndex } as CSSProperties}
    aria-label={expanded ? undefined : `${work.title}，${work.author}，${date(work.start)}`}
    onPointerEnter={(event) => { if (!expanded && event.pointerType !== 'touch') onHover(work.id) }}
    onPointerLeave={(event) => { if (!expanded && event.pointerType !== 'touch') onHover(null) }}
    onFocus={() => { if (!expanded) onHover(work.id) }} onBlur={() => { if (!expanded) onHover(null) }}
    onClick={activate}
    onKeyDown={(event) => {
      if (expanded) event.stopPropagation()
      if (!expanded && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); activate() }
      if (expanded && event.key === 'Escape') { event.preventDefault(); onClose() }
      if (expanded && event.key === 'Tab') {
        const elements = [...ref.current!.querySelectorAll<HTMLElement>('button,a[href],input,[tabindex="0"]')]
        const first = elements[0]
        const last = elements.at(-1)
        if (event.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) { event.preventDefault(); last?.focus({ preventScroll: true }) }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus({ preventScroll: true }) }
      }
    }}
  >
    <div className="card-flipper" style={{ transform: expanded ? undefined : 'rotateY(0rad)' }}>
      <div className="card-front" aria-hidden={expanded ? true : undefined}><div className="card-surface">
        <img className={work.cover_blur ? 'cover-blurred' : undefined} src={assetUrl(work.cover)} alt="" draggable={false} onError={(event) => { event.currentTarget.style.visibility = 'hidden' }} />
        <AdultBadge work={work} />
        {!work.cover_source && <span className="placeholder-mark" aria-hidden="true">✳</span>}
        <div className="card-caption" lang="ja"><h2>{work.title}</h2><p>{work.author}</p></div>
        <span className="card-open" aria-hidden="true"><ArrowUpRight size={17} /></span>
      </div></div>
      {expanded && <Detail work={work} onClose={onClose} />}
    </div>
  </div>
}
