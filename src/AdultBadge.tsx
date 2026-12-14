import { flag } from './data'
import type { Work } from './types'
import SourceLinks from './SourceLinks'

export default function AdultBadge({ work, showSources = false }: { work: Work; showSources?: boolean }) {
  if (flag(work.adult) !== 'O') return null
  return <span className="adult-label"><span className="adult-badge">R18</span>{showSources && <SourceLinks urls={work.sources?.adult} label="R18" />}</span>
}
