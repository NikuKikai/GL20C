import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowDown, Check, Columns3, Focus, Languages, Layers2, Minus, Plus, Search, X } from 'lucide-react'
import { catalog, chapterDates } from './data'
import { dimensions, dimensionDefinition } from './dimensions'
import { AXIS_GAP, buildLayout, CARD_HEIGHT, CARD_WIDTH, dateY, YEAR_HEIGHT } from './layout'
import type { PositionedWork } from './layout'
import type { Dimension, Work } from './types'
import { useCanvas } from './useCanvas'
import { useAxisRotation } from './useAxisRotation'
import { projectLayouts, QUARTER_TURN } from './projection'
import { useLocale } from './i18n'
import type { Locale } from './i18n'
import WorkCard from './WorkCard'
import { avoidTimeAxis } from './axisAvoidance'

const colorStyle = (color: string): CSSProperties => ({ '--group-color': color } as CSSProperties)
const toggle = <T,>(set: ReadonlySet<T>, value: T) => { const next = new Set(set); if (next.has(value)) next.delete(value); else next.add(value); return next }

export default function Timeline() {
  const loc = useLocale()
  const { t } = loc
  const [dimension, setDimension] = useState<Dimension>('magazine')
  const [collapsedByDimension, setCollapsedByDimension] = useState<Record<string, Set<string>>>(() => Object.fromEntries(dimensions.map((d) => [d.id, new Set<string>()])))
  const [collapsedDecades, setCollapsedDecades] = useState<Set<number>>(new Set())
  const [activeId, setActiveId] = useState<string | null>(null)
  const [selected, setSelected] = useState<Work | null>(null)
  const [detailClosing, setDetailClosing] = useState(false)
  const scrimRef = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [columnsOpen, setColumnsOpen] = useState(false)
  const [transitioning, setTransitioning] = useState(false)
  const transitionTimer = useRef<number | undefined>(undefined)
  const searchRef = useRef<HTMLInputElement>(null)
  const columnsRef = useRef<HTMLDivElement>(null)
  const collapsedGroups = collapsedByDimension[dimension]
  const layouts = useMemo(() => Object.fromEntries(dimensions.map((d) => [d.id, buildLayout(catalog, d.id, collapsedByDimension[d.id], collapsedDecades)])), [collapsedByDimension, collapsedDecades])
  const rotation = useAxisRotation(dimension)
  const layout = layouts[dimension]
  const projectedWorks = useMemo(() => projectLayouts(layouts[rotation.from], layouts[rotation.to], rotation.angle), [layouts, rotation.from, rotation.to, rotation.angle])
  const sceneLayout = { ...layout, minX: Math.min(layouts[rotation.from].minX, layouts[rotation.to].minX), maxX: Math.max(layouts[rotation.from].maxX, layouts[rotation.to].maxX) }
  const canvas = useCanvas(sceneLayout)
  const { camera, size } = canvas
  const axisX = (size.width / 2 - camera.x) / camera.zoom
  const displayedWorks = projectedWorks.map((position) => ({ ...position, x: avoidTimeAxis(position.x, axisX, camera.zoom) }))
  const active = !canvas.dragging && !rotation.running ? displayedWorks.find((p) => p.work.id === activeId) : undefined
  const activeDates = active ? chapterDates(active.work) : []
  const activeYears = new Set(activeDates.map((date) => Number(date.slice(0, 4))))
  const headerDimension = rotation.angle < QUARTER_TURN / 2 ? rotation.from : rotation.to
  const headerLayout = layouts[headerDimension]
  const headerCollapsed = collapsedByDimension[headerDimension]
  const headerOpacity = Math.abs(Math.cos(rotation.angle * 2))
  const activeColumn = active ? dimensionDefinition(headerDimension).columnFor(active.work) : null
  const activeGroup = headerLayout.lanes.find((lane) => lane.id === activeColumn)?.group
  const groups = dimensionDefinition(dimension).groups(catalog)
  const term = query.trim().toLocaleLowerCase()
  const matches = useMemo(() => new Set(catalog.works.filter((w) => `${w.title} ${w.author} ${w.magazine_label} ${w.collection}`.toLocaleLowerCase().includes(term)).map((w) => w.id)), [term])
  const searchResults = term ? layout.works.filter((p) => matches.has(p.work.id)) : []
  const viewportTop = -camera.y / camera.zoom
  const viewportBottom = (size.height - camera.y) / camera.zoom
  const decade = layout.sections.find((s) => viewportTop + 180 / camera.zoom >= s.y && viewportTop + 180 / camera.zoom < s.y + s.height)?.decade ?? (viewportTop > layout.height - 550 ? -1 : 1950)

  useEffect(() => () => window.clearTimeout(transitionTimer.current), [])
  useEffect(() => { if (searchOpen) searchRef.current?.focus() }, [searchOpen])
  useEffect(() => {
    const dismiss = (event: PointerEvent) => { if (columnsRef.current && !columnsRef.current.contains(event.target as Node)) setColumnsOpen(false) }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [])

  const animate = () => { setTransitioning(true); window.clearTimeout(transitionTimer.current); transitionTimer.current = window.setTimeout(() => setTransitioning(false), 950) }
  const changeDimension = (next: Dimension) => { if (next !== dimension) { setDimension(next); setActiveId(null) } }
  const collapseGroup = (id: string) => {
    if (rotation.running) return
    animate()
    const next = toggle(collapsedGroups, id)
    const nextLayout = buildLayout(catalog, dimension, next, collapsedDecades)
    setCollapsedByDimension((previous) => ({ ...previous, [dimension]: next }))
    canvas.move(camera, nextLayout)
  }
  const collapseDecade = (value: number) => {
    if (rotation.running) return
    animate()
    const next = toggle(collapsedDecades, value)
    const nextLayout = buildLayout(catalog, dimension, collapsedGroups, next)
    const before = dateY(String(value), layout.sections)
    const after = dateY(String(value), nextLayout.sections)
    setCollapsedDecades(next)
    const section = nextLayout.sections.find((s) => s.decade === value)!
    canvas.move({ ...camera, y: next.has(value) ? 100 - section.y * camera.zoom : camera.y + (before - after) * camera.zoom }, nextLayout)
  }
  const jump = (value: number) => { canvas.goToDate(value === -1 ? '' : String(value)); setActiveId(null) }
  const focusWork = (position: PositionedWork) => {
    canvas.move({ ...camera, x: size.width / 2 - (position.x + CARD_WIDTH / 2) * camera.zoom, y: size.height / 2 - (position.y + CARD_HEIGHT / 2) * camera.zoom })
    setActiveId(position.work.id)
    setSearchOpen(false)
  }
  const openWork = (work: Work) => { if (!canvas.suppressClick.current) { setDetailClosing(false); setSelected(work); setActiveId(work.id) } }
  const closeDetail = () => setDetailClosing(true)
  const finishDetail = () => { setSelected(null); setDetailClosing(false); scrimRef.current?.style.setProperty('opacity', '0') }
  const detailProgress = (progress: number) => scrimRef.current?.style.setProperty('opacity', String(progress))
  const goToGroup = (id: string) => {
    const band = layout.bands.find((b) => b.id === id)!
    canvas.move({ ...camera, x: size.width / 2 - (band.x + Math.min(band.width, 650) / 2) * camera.zoom })
  }

  return <main className="app-shell">
    <header className="masthead">
      <a className="brand" draggable={false} href="./" onClick={(event) => { event.preventDefault(); canvas.reset() }} aria-label={`${t('title')} — ${t('reset')}`}><span className="brand-monogram">GL</span><strong>{t('title')}</strong></a>
      <div className="dimension-switch" role="group" aria-label={t('dimensions')}>{dimensions.map((item) => <button key={item.id} disabled={rotation.running && item.id !== rotation.from && item.id !== rotation.to} className={dimension === item.id ? 'selected' : ''} aria-pressed={dimension === item.id} onClick={() => changeDimension(item.id)}>{item.icon === 'columns' ? <Columns3 size={17} /> : <Layers2 size={17} />}{item.id === 'magazine' ? t('magazine') : item.id === 'relationship' ? t('relationship') : item.label}</button>)}</div>
      <div className="header-actions">
        <span className="archive-count"><b>{term ? matches.size : catalog.works.length}</b> {t('works')}</span>
        <button className={`icon-button ${searchOpen ? 'selected' : ''}`} aria-label={t('search')} aria-expanded={searchOpen} onClick={() => { setSearchOpen(!searchOpen); setColumnsOpen(false) }}><Search size={20} /></button>
        <div className="columns-control" ref={columnsRef}>
          <button className={`icon-button ${columnsOpen ? 'selected' : ''}`} aria-label={t('columns')} aria-expanded={columnsOpen} onClick={() => { setColumnsOpen(!columnsOpen); setSearchOpen(false) }}><Columns3 size={20} /></button>
          {columnsOpen && <div className="columns-popover">{groups.map((group) => <section key={group.id}><div className="column-group-heading"><button onClick={() => { goToGroup(group.id); setColumnsOpen(false) }}><i style={{ background: group.color }} />{loc.group(group.id, group.label)}</button><button className="icon-button small" aria-label={loc.action(collapsedGroups.has(group.id), loc.group(group.id, group.label))} aria-expanded={!collapsedGroups.has(group.id)} onClick={() => collapseGroup(group.id)}>{collapsedGroups.has(group.id) ? <Plus size={16} /> : <Minus size={16} />}</button></div>{!collapsedGroups.has(group.id) && layout.lanes.filter((l) => l.group === group.id).map((lane) => <button className="column-link" key={lane.id} onClick={() => { canvas.move({ ...camera, x: size.width / 2 - (lane.x + lane.width / 2) * camera.zoom }); setColumnsOpen(false) }}><span>{loc.lane(lane.id, lane.label, dimension)}</span><small>{lane.count}</small></button>)}</section>)}</div>}
        </div>
        <label className="language-switch"><Languages size={17} /><select aria-label={t('language')} value={loc.locale} onChange={(event) => loc.setLocale(event.target.value as Locale)}><option value="zh">中文</option><option value="en">English</option><option value="ja">日本語</option></select></label>
      </div>
    </header>

    {searchOpen && <div className="search-panel"><div className="search-field"><Search size={18} /><input ref={searchRef} aria-label={t('search')} placeholder={t('searchPlaceholder')} value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === 'Escape') setSearchOpen(false); if (event.key === 'Enter' && searchResults[0]) focusWork(searchResults[0]) }} /><button className="icon-button small" aria-label={t('clearSearch')} onClick={() => { setQuery(''); searchRef.current?.focus() }}><X size={17} /></button></div>{term && <div className="search-results">{searchResults.length ? searchResults.map((position) => <button key={position.work.id} onClick={() => focusWork(position)}><span lang="ja">{position.work.title}<small>{position.work.author}</small></span><time>{loc.date(position.work.start)}</time></button>) : <p>{t('noResults')}</p>}</div>}</div>}

    <div className={`timeline-viewport ${canvas.dragging ? 'dragging' : ''} ${transitioning ? 'rearranging' : ''} ${rotation.running ? 'axis-rotating' : ''}`} data-rotation-angle={rotation.angle} data-projection="orthographic" ref={canvas.ref} {...canvas.handlers} onKeyDown={(event) => {
      if ((event.target as HTMLElement).closest('[data-ui],button,input,select') && event.target !== event.currentTarget) return
      const movement = { ArrowUp: [0, 100], ArrowDown: [0, -100], ArrowLeft: [100, 0], ArrowRight: [-100, 0] }[event.key]
      if (movement) { event.preventDefault(); canvas.move({ ...camera, x: camera.x + movement[0], y: camera.y + movement[1] }) }
      if (event.key === 'Home') canvas.reset()
    }} tabIndex={0} aria-label={t('canvas')}>
      <div className="column-headers" data-ui>
        {headerLayout.bands.map((band, index) => {
          const left = camera.x + band.x * camera.zoom
          const width = band.width * camera.zoom
          const visibleLeft = Math.max(12, left)
          const visibleRight = Math.min(size.width - 12, left + width)
          return <div key={`${band.id}-${index}`} className={`group-header ${activeGroup === band.id ? 'active' : ''}`} style={{ left, width, opacity: headerOpacity, ...colorStyle(band.color) }}>
            {visibleRight - visibleLeft > 70 && <button className="group-header-label" style={{ left: visibleLeft - left + 12 }} onClick={() => collapseGroup(band.id)} aria-expanded={!band.collapsed}><span className="group-dot" />{loc.group(band.id, band.label)}<span className="group-count">{band.count}</span>{band.collapsed ? <Plus size={14} /> : <Minus size={14} />}</button>}
          </div>
        })}
        {headerLayout.lanes.filter((lane, index, all) => !headerCollapsed.has(lane.group) || all.findIndex((l) => l.group === lane.group) === index).map((lane) => <button className={`lane-header ${activeColumn === lane.id || headerCollapsed.has(lane.group) && activeGroup === lane.group ? 'active' : ''}`} data-column-id={lane.id} key={lane.id} style={{ left: camera.x + lane.x * camera.zoom, width: lane.width * camera.zoom, opacity: headerOpacity, ...colorStyle(lane.color) }} onClick={() => canvas.move({ ...camera, x: size.width / 2 - (lane.x + lane.width / 2) * camera.zoom })}><span>{headerCollapsed.has(lane.group) ? loc.group(lane.group, lane.label) : loc.lane(lane.id, lane.label, headerDimension)}</span><small>{headerCollapsed.has(lane.group) ? '' : lane.count}</small></button>)}
        <div className="axis-header" style={{ left: size.width / 2 }}><span>{t('firstAppearance')}</span><ArrowDown size={14} /></div>
      </div>

      <div className="world" style={{ transform: `translate(${camera.x}px, ${camera.y}px) scale(${camera.zoom})` }}>
        {[{ scene: layouts[rotation.from], weight: Math.cos(rotation.angle), id: rotation.from, plane: 'from' }, { scene: layouts[rotation.to], weight: Math.sin(rotation.angle), id: rotation.to, plane: 'to' }].map(({ scene, weight, id, plane }) => {
          const collapsed = collapsedByDimension[id]
          const column = active ? dimensionDefinition(id).columnFor(active.work) : null
          return <div key={plane} className="column-plane">
            {scene.bands.map((band, index) => <div key={`band-${band.id}-${index}`} className="column-band" style={{ left: band.x * weight, width: band.width * weight, height: scene.height, opacity: weight, ...colorStyle(band.color) }} />)}
            {scene.lanes.filter((lane, index, all) => !collapsed.has(lane.group) || all.findIndex((l) => l.group === lane.group) === index).map((lane, index) => <div key={lane.id} className={`lane-field ${index % 2 ? 'alternate' : ''} ${column === lane.id || collapsed.has(lane.group) && scene.lanes.find((l) => l.id === column)?.group === lane.group ? 'active' : ''}`} style={{ left: (lane.x + 6) * weight, width: (lane.width - 12) * weight, height: scene.height, opacity: weight, ...colorStyle(lane.color) }} />)}
          </div>
        })}
        {layout.sections.map((section, index) => <div key={section.decade} className={`decade-band ${index % 2 ? 'alternate' : ''} ${section.collapsed ? 'collapsed' : ''}`} style={{ left: sceneLayout.minX, top: section.y, width: sceneLayout.maxX - sceneLayout.minX, height: section.height }}><span className="decade-watermark" style={{ left: -sceneLayout.minX + AXIS_GAP / 2 + 18 }}>{section.decade}<small>s</small></span></div>)}
        <div className="unknown-band" style={{ left: sceneLayout.minX, top: layout.height - 550, width: sceneLayout.maxX - sceneLayout.minX, height: 550 }} />
        <svg className="connections" width="1" height="1" aria-hidden="true">
          {displayedWorks.filter((p) => p.y > viewportTop - 350 && p.y < viewportBottom + 350 || p.work.id === active?.work.id).map((position) => {
            const isActive = position.work.id === active?.work.id
            const endpoint = position.x + CARD_WIDTH / 2 < axisX ? position.x + CARD_WIDTH : position.x
            return <g key={position.work.id} className={`connection ${isActive ? 'active' : ''} ${term && !matches.has(position.work.id) ? 'faded' : ''}`} style={colorStyle(position.color)}><path d={`M ${axisX} ${position.anchorY} C ${axisX + (endpoint - axisX) * 0.4} ${position.anchorY}, ${axisX + (endpoint - axisX) * 0.6} ${position.y}, ${endpoint} ${position.y}`} /><circle cx={axisX} cy={position.anchorY} r={isActive ? 5 : 3} className={position.work.start.length === 4 ? 'approximate-point' : ''} /><circle cx={endpoint} cy={position.y} r="2" /></g>
          })}
        </svg>
        <div className="cards">{displayedWorks.map((position) => <WorkCard key={position.work.id} position={position} zIndex={position.zIndex} active={position.work.id === active?.work.id} faded={!!term && !matches.has(position.work.id)} expanded={selected?.id === position.work.id} closing={selected?.id === position.work.id && detailClosing} rotating={rotation.running} onHover={setActiveId} onOpen={openWork} onClose={closeDetail} onClosed={finishDetail} onProgress={detailProgress} />)}</div>
      </div>

      <div className="axis-gutter" aria-hidden="true" />
      <div className="world fixed-time-axis" style={{ transform: `translate(${size.width / 2}px, ${camera.y}px) scale(${camera.zoom})` }}>
        <svg className="connections" width="1" height="1" aria-hidden="true">
          <line className="time-spine" x1="0" x2="0" y1="0" y2={layout.height} />
          {layout.sections.flatMap((section) => section.collapsed ? [] : Array.from({ length: 120 }, (_, index) => {
            const y = section.y + 74 + index / 12 * YEAR_HEIGHT
            return <line key={`${section.decade}-${index}`} className={index % 12 === 0 ? 'year-tick' : 'month-tick'} x1={index % 12 === 0 ? -12 : -4} x2={index % 12 === 0 ? 12 : 4} y1={y} y2={y} />
          }))}
          {activeDates.map((date) => <g key={date} className="chapter-marker" transform={`translate(0 ${dateY(date, layout.sections)})`}><circle className="chapter-halo" r="11" /><circle r="4" /></g>)}
        </svg>
        <div className="year-labels">{layout.sections.flatMap((section) => section.collapsed
          ? [<button key={section.decade} data-ui className={`year-label collapsed-year ${[...activeYears].some((year) => year >= section.decade && year < section.decade + 10) ? 'active' : ''}`} style={{ top: section.y + 82 }} onClick={() => collapseDecade(section.decade)} aria-label={loc.action(true, loc.decade(section.decade))}>{section.decade}s<Plus size={12} /></button>]
          : Array.from({ length: 10 }, (_, index) => <span key={section.decade + index} data-year={section.decade + index} className={`year-label ${index === 0 ? 'decade-year' : ''} ${activeYears.has(section.decade + index) ? 'active' : ''}`} style={{ top: section.y + 74 + index * YEAR_HEIGHT }}>{section.decade + index}</span>))}<span className={`year-label unknown-label ${active && !active.work.start ? 'active' : ''}`} style={{ top: layout.height - 460 }}>{t('unknownDate')}</span></div>
      </div>

      <nav className="decade-nav" data-ui aria-label={t('decades')}><span className="nav-label">{t('decades')}</span>{layout.sections.map(({ decade: value }) => <div className={`decade-nav-item ${decade === value ? 'current' : ''}`} key={value}><button className="decade-jump" aria-current={decade === value ? 'date' : undefined} onClick={() => jump(value)}>{value}<small>s</small></button><button className="decade-toggle" aria-label={loc.action(collapsedDecades.has(value), loc.decade(value))} aria-expanded={!collapsedDecades.has(value)} onClick={() => collapseDecade(value)}>{collapsedDecades.has(value) ? <Plus size={13} /> : <Minus size={13} />}</button></div>)}<button className={`unknown-jump ${decade === -1 ? 'current' : ''}`} onClick={() => jump(-1)}>{t('unknownDecade')}</button></nav>
      <div className="view-controls" data-ui role="group" aria-label={t('viewControls')}><button className="icon-button" aria-label={t('zoomIn')} disabled={camera.zoom >= 1.65} onClick={() => canvas.zoomTo(camera.zoom * 1.2)}><Plus size={19} /></button><button className="zoom-value" aria-label={t('resetZoom')} onClick={() => canvas.zoomTo(1)}>{Math.round(camera.zoom * 100)}<small>%</small></button><button className="icon-button" aria-label={t('zoomOut')} disabled={camera.zoom <= 0.35} onClick={() => canvas.zoomTo(camera.zoom / 1.2)}><Minus size={19} /></button><span className="control-separator" /><button className="icon-button" aria-label={t('reset')} onClick={canvas.reset}><Focus size={19} /></button></div>
      {term && <button className="search-filter" data-ui aria-label={t('clearSearch')} onClick={() => { setQuery(''); setSearchOpen(false) }}><Check size={14} />{matches.size} / {catalog.works.length}<X size={14} /></button>}
    </div>
    {selected && <div className="detail-scrim" ref={scrimRef} onClick={closeDetail} aria-hidden="true" />}
  </main>
}
