import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Calendar, Check, Columns3, Focus, Minus, Plus, Search, X } from 'lucide-react'
import { catalog, chapterDates } from './data'
import { dimensions, dimensionDefinition } from './dimensions'
import { buildLayout, dateY, samplePolyline } from './layout'
import type { PositionedWork } from './layout'
import type { Dimension, Work } from './types'
import { useCanvas } from './useCanvas'
import { useAxisRotation } from './useAxisRotation'
import { projectLayouts, QUARTER_TURN } from './projection'
import { useLocale } from './i18n'
import type { Locale } from './i18n'
import WorkCard from './WorkCard'
import { adaptLayoutToAxis, avoidTimeAxis, AXIS_CLEARANCE } from './axisAvoidance'
import { useJumpAnimation } from './useJumpAnimation'
import { clampHorizontalPan, horizontalPanEnvelope } from './panBounds'

const colorStyle = (color: string): CSSProperties => ({ '--group-color': color } as CSSProperties)
const toggle = <T,>(set: ReadonlySet<T>, value: T) => { const next = new Set(set); if (next.has(value)) next.delete(value); else next.add(value); return next }

function simplifyPolyline(ys: number[], xs: number[]) {
  const pts: [number, number][] = []
  for (let i = 0; i < ys.length; i++) {
    if (pts.length >= 2) {
      const [x0, y0] = pts[pts.length - 2]
      const [x1, y1] = pts[pts.length - 1]
      const x2 = xs[i]
      const y2 = ys[i]
      if (Math.abs((x1 - x0) * (y2 - y1) - (x2 - x1) * (y1 - y0)) < 1e-2) {
        pts[pts.length - 1] = [x2, y2]
        continue
      }
    }
    pts.push([xs[i], ys[i]])
  }
  return pts
}

function ribbonPath(ys: number[], leftXs: number[], rightXs: number[]) {
  const left = simplifyPolyline(ys, leftXs)
  const right = simplifyPolyline(ys, rightXs)
  let d = `M ${left[0][0]} ${left[0][1]}`
  for (let i = 1; i < left.length; i++) d += ` L ${left[i][0]} ${left[i][1]}`
  for (let i = right.length - 1; i >= 0; i--) d += ` L ${right[i][0]} ${right[i][1]}`
  return `${d} Z`
}

function edgePath(ys: number[], xs: number[]) {
  const pts = simplifyPolyline(ys, xs)
  let d = `M ${pts[0][0]} ${pts[0][1]}`
  for (let i = 1; i < pts.length; i++) d += ` L ${pts[i][0]} ${pts[i][1]}`
  return d
}

export default function Timeline() {
  const loc = useLocale()
  const { t } = loc
  const [dimension, setDimension] = useState<Dimension>('magazine')
  const [collapsedByDimension, setCollapsedByDimension] = useState<Record<string, Set<string>>>(() => Object.fromEntries(dimensions.map((d) => [d.id, new Set<string>()])))
  const [collapsedDecades, setCollapsedDecades] = useState<Set<number>>(new Set())
  const [yScale, setYScale] = useState(1)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [selected, setSelected] = useState<Work | null>(null)
  const [detailClosing, setDetailClosing] = useState(false)
  const scrimRef = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [columnsOpen, setColumnsOpen] = useState(false)
  const [decadesOpen, setDecadesOpen] = useState(false)
  const [transitioning, setTransitioning] = useState(false)
  const transitionTimer = useRef<number | undefined>(undefined)
  const searchRef = useRef<HTMLInputElement>(null)
  const columnsRef = useRef<HTMLDivElement>(null)
  const decadesRef = useRef<HTMLDivElement>(null)
  const collapsedGroups = collapsedByDimension[dimension]
  const canvas = useCanvas()
  const { camera, size } = canvas
  const layouts = useMemo(() => Object.fromEntries(dimensions.map((d) => [d.id, buildLayout(catalog, d.id, collapsedByDimension[d.id], collapsedDecades, { cardScale: camera.zoom, yScale })])), [collapsedByDimension, collapsedDecades, camera.zoom, yScale])
  const rotation = useAxisRotation(dimension)
  const layout = layouts[dimension]
  const sceneLayout = { ...layout, minX: Math.min(layouts[rotation.from].minX, layouts[rotation.to].minX), maxX: Math.max(layouts[rotation.from].maxX, layouts[rotation.to].maxX) }
  const axisX = size.width / 2 - camera.x
  const adaptedFrom = useMemo(() => adaptLayoutToAxis(layouts[rotation.from], collapsedByDimension[rotation.from], axisX, 1), [layouts, collapsedByDimension, rotation.from, axisX])
  const adaptedTo = useMemo(() => rotation.to === rotation.from ? adaptedFrom : adaptLayoutToAxis(layouts[rotation.to], collapsedByDimension[rotation.to], axisX, 1), [layouts, collapsedByDimension, rotation.from, rotation.to, adaptedFrom, axisX])
  const settledIsFrom = rotation.angle < QUARTER_TURN / 2
  const settledDimension = settledIsFrom ? rotation.from : rotation.to
  const animatedSettled = useJumpAnimation(settledIsFrom ? adaptedFrom : adaptedTo, layouts[settledDimension].works, axisX, settledDimension, !rotation.running)
  const effectiveFrom = rotation.running || !settledIsFrom ? adaptedFrom : animatedSettled
  const effectiveTo = rotation.running || settledIsFrom ? adaptedTo : animatedSettled
  const projectedWorks = useMemo(() => projectLayouts(effectiveFrom, effectiveTo, rotation.angle), [effectiveFrom, effectiveTo, rotation.angle])
  const displayedWorks = rotation.running ? projectedWorks.map((position) => ({ ...position, x: avoidTimeAxis(position.x, axisX, 1, layout.cardWidth) })) : projectedWorks
  const panBounds = useMemo(() => horizontalPanEnvelope(
    rotation.running ? [layouts[rotation.from], layouts[rotation.to]] : [layouts[settledDimension]],
    layout.cardWidth, AXIS_CLEARANCE,
  ), [layouts, rotation.running, rotation.from, rotation.to, settledDimension, layout.cardWidth])
  canvas.syncLayout({ ...sceneLayout, ...panBounds })
  const boundedX = clampHorizontalPan(camera.x, size.width, panBounds)
  useLayoutEffect(() => {
    // Reconcile limits after zoom, folding, dimension changes and viewport resizing.
    if (Math.abs(boundedX - camera.x) > 0.5) canvas.move({ ...camera, x: boundedX })
  }, [boundedX, camera, canvas.move])
  const displayMinX = Math.min(sceneLayout.minX, effectiveFrom.minX, effectiveTo.minX, -camera.x)
  const displayMaxX = Math.max(sceneLayout.maxX, effectiveFrom.maxX, effectiveTo.maxX, size.width - camera.x)
  const active = !canvas.dragging && !rotation.running ? displayedWorks.find((p) => p.work.id === activeId) : undefined
  const activeDates = active ? chapterDates(active.work) : []
  const activeYears = new Set(activeDates.map((date) => Number(date.slice(0, 4))))
  const headerDimension = rotation.angle < QUARTER_TURN / 2 ? rotation.from : rotation.to
  const headerLayout = rotation.angle < QUARTER_TURN / 2 ? effectiveFrom : effectiveTo
  const rawHeaderLayout = layouts[headerDimension]
  const headerCollapsed = collapsedByDimension[headerDimension]
  const headerOpacity = Math.abs(Math.cos(rotation.angle * 2))
  const activeColumn = active ? dimensionDefinition(headerDimension).columnFor(active.work) : null
  const activeGroup = headerLayout.lanes.find((lane) => lane.id === activeColumn)?.group
  const groups = dimensionDefinition(dimension).groups(catalog)
  const term = query.trim().toLocaleLowerCase()
  const matches = useMemo(() => new Set(catalog.works.filter((w) => `${w.title} ${w.author} ${w.magazine_label} ${w.collection}`.toLocaleLowerCase().includes(term)).map((w) => w.id)), [term])
  const searchResults = term ? layout.works.filter((p) => matches.has(p.work.id)) : []
  const viewportTop = -camera.y
  const viewportBottom = size.height - camera.y
  const headerY = viewportTop + 74
  const viewportCenterY = (viewportTop + viewportBottom) / 2
  const sectionsHeight = layout.sections.reduce((sum, s) => sum + s.height, 0)
  const unknownHeight = layout.height - sectionsHeight
  const decade = layout.sections.find((s) => viewportTop + 180 >= s.y && viewportTop + 180 < s.y + s.height)?.decade ?? (viewportTop > sectionsHeight ? -1 : 1950)

  useEffect(() => () => window.clearTimeout(transitionTimer.current), [])
  useEffect(() => { if (searchOpen) searchRef.current?.focus() }, [searchOpen])
  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (columnsRef.current && !columnsRef.current.contains(event.target as Node)) setColumnsOpen(false)
      if (decadesRef.current && !decadesRef.current.contains(event.target as Node)) setDecadesOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [])

  const animate = () => { setTransitioning(true); window.clearTimeout(transitionTimer.current); transitionTimer.current = window.setTimeout(() => setTransitioning(false), 950) }
  const changeDimension = (next: Dimension) => { if (next !== dimension) { setDimension(next); setActiveId(null) } }
  const collapseGroup = (id: string) => {
    if (rotation.running) return
    animate()
    const next = toggle(collapsedGroups, id)
    const nextLayout = buildLayout(catalog, dimension, next, collapsedDecades, { cardScale: camera.zoom, yScale })
    setCollapsedByDimension((previous) => ({ ...previous, [dimension]: next }))
    canvas.move(camera, nextLayout)
  }
  const collapseDecade = (value: number) => {
    if (rotation.running) return
    animate()
    const next = toggle(collapsedDecades, value)
    const nextLayout = buildLayout(catalog, dimension, collapsedGroups, next, { cardScale: camera.zoom, yScale })
    const before = dateY(String(value), layout.sections, layout.yearHeight)
    const after = dateY(String(value), nextLayout.sections, nextLayout.yearHeight)
    setCollapsedDecades(next)
    const section = nextLayout.sections.find((s) => s.decade === value)!
    canvas.move({ ...camera, y: next.has(value) ? 100 - section.y : camera.y + (before - after) }, nextLayout)
  }
  const changeYScale = (nextScale: number) => {
    const clamped = Math.max(0.2, Math.min(1, Math.round(nextScale * 20) / 20))
    const nextLayout = buildLayout(catalog, dimension, collapsedGroups, collapsedDecades, { cardScale: camera.zoom, yScale: clamped })
    const beforeY = size.height / 2 - camera.y
    const section = layout.sections.find((s) => beforeY >= s.y && beforeY < s.y + s.height)
    let nextY = camera.y
    if (section) {
      const nextSection = nextLayout.sections.find((s) => s.decade === section.decade)!
      const frac = section.height > 0 ? (beforeY - section.y) / section.height : 0
      nextY = size.height / 2 - (nextSection.y + frac * nextSection.height)
    } else if (beforeY >= sectionsHeight) {
      const nextSectionsHeight = nextLayout.sections.reduce((sum, s) => sum + s.height, 0)
      nextY = size.height / 2 - (nextSectionsHeight + (beforeY - sectionsHeight) * (clamped / yScale))
    }
    setYScale(clamped)
    canvas.move({ ...camera, y: nextY }, nextLayout)
  }
  const resetView = () => {
    const nextZoom = size.width < 640 ? 0.72 : 0.9
    const nextLayout = buildLayout(catalog, dimension, collapsedGroups, collapsedDecades, { cardScale: nextZoom, yScale: 1 })
    setYScale(1)
    canvas.reset(nextLayout)
  }
  const jump = (value: number) => {
    const section = layout.sections.find((s) => s.decade === value)
    canvas.goToDate(value === -1 ? '' : String(section?.startYear ?? value))
    setActiveId(null)
  }
  const focusWork = (position: PositionedWork) => {
    canvas.move({ ...camera, x: size.width / 2 - (position.x + layout.cardWidth / 2), y: size.height / 2 - (position.y + layout.cardHeight / 2) })
    setActiveId(position.work.id)
    setSearchOpen(false)
  }
  const openWork = (work: Work) => { if (!canvas.suppressClick.current) { setDetailClosing(false); setSelected(work); setActiveId(work.id) } }
  const closeDetail = () => setDetailClosing(true)
  const finishDetail = () => { setSelected(null); setDetailClosing(false); scrimRef.current?.style.setProperty('opacity', '0') }
  const detailProgress = (progress: number) => scrimRef.current?.style.setProperty('opacity', String(progress))
  const goToGroup = (id: string) => {
    const band = layout.bands.find((b) => b.id === id)!
    const bandLeft = samplePolyline(layout.ys, band.leftXs, viewportCenterY)
    const bandRight = samplePolyline(layout.ys, band.rightXs, viewportCenterY)
    canvas.move({ ...camera, x: size.width / 2 - (bandLeft + Math.min(bandRight - bandLeft, 650) / 2) })
  }

  return <main className="app-shell">
    <header className="masthead">
      <div className="brand-group">
        <a className="brand" draggable={false} href="./" onClick={(event) => { event.preventDefault(); resetView() }} aria-label={`${t('title')} — ${t('reset')}`}><strong>{t('title')}</strong></a>
        <span className="archive-count"><b>{term ? matches.size : catalog.works.length}</b> {t('works')}</span>
      </div>
      <div className="dimension-switch" role="group" aria-label={t('dimensions')}>{dimensions.filter((item) => item.id !== 'relationship').map((item) => <button key={item.id} disabled={rotation.running && item.id !== rotation.from && item.id !== rotation.to} className={dimension === item.id ? 'selected' : ''} aria-pressed={dimension === item.id} onClick={() => changeDimension(item.id)}>{item.id === 'magazine' ? t('magazine') : item.id === 'relationship' ? t('relationship') : item.label}</button>)}</div>
      <div className="header-actions">
        <button className={`icon-button ${searchOpen ? 'selected' : ''}`} aria-label={t('search')} aria-expanded={searchOpen} onClick={() => { setSearchOpen(!searchOpen); setColumnsOpen(false); setDecadesOpen(false) }}><Search size={17} /></button>
        <div className="columns-control" ref={decadesRef}>
          <button className={`icon-button ${decadesOpen ? 'selected' : ''}`} aria-label={t('decades')} aria-expanded={decadesOpen} onClick={() => { setDecadesOpen(!decadesOpen); setColumnsOpen(false); setSearchOpen(false) }}><Calendar size={17} /></button>
          {decadesOpen && <div className="columns-popover decades-popover">
            <div className="yscale-control">
              <div className="yscale-heading"><span>{t('yScale')}</span><button className="yscale-reset" onClick={() => changeYScale(1)}>{Math.round(yScale * 100)}%</button></div>
              <input type="range" aria-label={t('yScale')} min={0.2} max={1} step={0.05} value={yScale} onChange={(event) => changeYScale(Number(event.target.value))} />
            </div>
            {layout.sections.map(({ decade: value }) => <div className={`decade-menu-item ${decade === value ? 'current' : ''}`} key={value}>
              <button className="column-link" aria-current={decade === value ? 'date' : undefined} onClick={() => { jump(value); setDecadesOpen(false) }}><span>{value}s</span></button>
              <button className="icon-button small" aria-label={loc.action(collapsedDecades.has(value), loc.decade(value))} aria-expanded={!collapsedDecades.has(value)} onClick={() => collapseDecade(value)}>{collapsedDecades.has(value) ? <Plus size={15} /> : <Minus size={15} />}</button>
            </div>)}
            <div className={`decade-menu-item unknown-menu-item ${decade === -1 ? 'current' : ''}`}>
              <button className="column-link" onClick={() => { jump(-1); setDecadesOpen(false) }}><span>{t('unknownDate')}</span></button>
            </div>
          </div>}
        </div>
        <div className="columns-control" ref={columnsRef}>
          <button className={`icon-button ${columnsOpen ? 'selected' : ''}`} aria-label={t('columns')} aria-expanded={columnsOpen} onClick={() => { setColumnsOpen(!columnsOpen); setSearchOpen(false); setDecadesOpen(false) }}><Columns3 size={17} /></button>
          {columnsOpen && <div className="columns-popover">{groups.map((group) => <section key={group.id}><div className="column-group-heading"><button onClick={() => { goToGroup(group.id); setColumnsOpen(false) }}><i style={{ background: group.color }} />{loc.group(group.id, group.label)}</button><button className="icon-button small" aria-label={loc.action(collapsedGroups.has(group.id), loc.group(group.id, group.label))} aria-expanded={!collapsedGroups.has(group.id)} onClick={() => collapseGroup(group.id)}>{collapsedGroups.has(group.id) ? <Plus size={16} /> : <Minus size={16} />}</button></div>{!collapsedGroups.has(group.id) && layout.lanes.filter((l) => l.group === group.id).map((lane) => <button className="column-link" key={lane.id} onClick={() => { const l = samplePolyline(layout.ys, lane.leftXs, viewportCenterY); const r = samplePolyline(layout.ys, lane.rightXs, viewportCenterY); canvas.move({ ...camera, x: size.width / 2 - (l + r) / 2 }); setColumnsOpen(false) }}><span>{loc.lane(lane.id, lane.label, dimension)}</span><small>{lane.count}</small></button>)}</section>)}</div>}
        </div>
        <button className="zoom-value" aria-label={t('resetZoom')} onClick={() => canvas.zoomTo(1)}>{Math.round(camera.zoom * 100)}<small>%</small></button>
        <button className="icon-button" aria-label={t('reset')} onClick={resetView}><Focus size={17} /></button>
        <label className="language-switch"><select aria-label={t('language')} value={loc.locale} onChange={(event) => loc.setLocale(event.target.value as Locale)}><option value="zh">中文</option><option value="en">English</option><option value="ja">日本語</option></select></label>
      </div>
    </header>

    {searchOpen && <div className="search-panel"><div className="search-field"><Search size={18} /><input ref={searchRef} aria-label={t('search')} placeholder={t('searchPlaceholder')} value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === 'Escape') setSearchOpen(false); if (event.key === 'Enter' && searchResults[0]) focusWork(searchResults[0]) }} /><button className="icon-button small" aria-label={t('clearSearch')} onClick={() => { setQuery(''); searchRef.current?.focus() }}><X size={17} /></button></div>{term && <div className="search-results">{searchResults.length ? searchResults.map((position) => <button key={position.work.id} onClick={() => focusWork(position)}><span lang="ja">{position.work.title}<small>{position.work.author}</small></span><time>{loc.date(position.work.start)}</time></button>) : <p>{t('noResults')}</p>}</div>}</div>}

    <div className={`timeline-viewport ${canvas.dragging ? 'dragging' : ''} ${transitioning ? 'rearranging' : ''} ${rotation.running ? 'axis-rotating' : ''}`} data-rotation-angle={rotation.angle} data-projection="linear" data-pan-min={panBounds.minX} data-pan-max={panBounds.maxX} ref={canvas.ref} {...canvas.handlers} onKeyDown={(event) => {
      if ((event.target as HTMLElement).closest('[data-ui],button,input,select') && event.target !== event.currentTarget) return
      const movement = { ArrowUp: [0, 100], ArrowDown: [0, -100], ArrowLeft: [100, 0], ArrowRight: [-100, 0] }[event.key]
      if (movement) { event.preventDefault(); canvas.move({ ...camera, x: camera.x + movement[0], y: camera.y + movement[1] }) }
      if (event.key === 'Home') resetView()
    }} tabIndex={0} aria-label={t('canvas')}>
      <div className="column-headers" data-ui>
        {headerLayout.bands.map((band, index) => {
          const bandLeft = samplePolyline(headerLayout.ys, band.leftXs, headerY)
          const bandRight = samplePolyline(headerLayout.ys, band.rightXs, headerY)
          const left = camera.x + bandLeft
          const width = bandRight - bandLeft
          const visibleLeft = Math.max(12, left)
          const visibleRight = Math.min(size.width - 12, left + width)
          return <div key={`${band.id}-${index}`} className={`group-header ${activeGroup === band.id ? 'active' : ''}`} style={{ left, width, opacity: headerOpacity, ...colorStyle(band.color) }}>
            {visibleRight - visibleLeft > 70 && <button className="group-header-label" style={{ left: visibleLeft - left + 12 }} onClick={() => collapseGroup(band.id)} aria-expanded={!band.collapsed}><span className="group-dot" />{loc.group(band.id, band.label)}<span className="group-count">{band.count}</span>{band.collapsed ? <Plus size={14} /> : <Minus size={14} />}</button>}
          </div>
        })}
        {headerLayout.lanes.filter((lane, index, all) => !headerCollapsed.has(lane.group) || all.findIndex((l) => l.group === lane.group) === index).map((lane) => {
          const rawLane = rawHeaderLayout.lanes.find((l) => l.id === lane.id) ?? lane
          const laneLeft = samplePolyline(headerLayout.ys, lane.leftXs, headerY)
          const laneRight = samplePolyline(headerLayout.ys, lane.rightXs, headerY)
          const width = laneRight - laneLeft
          const isActive = activeColumn === lane.id || headerCollapsed.has(lane.group) && activeGroup === lane.group
          const label = headerCollapsed.has(lane.group) ? loc.group(lane.group, lane.label) : loc.lane(lane.id, lane.label, headerDimension)
          return <button className={`lane-header ${isActive ? 'active' : ''} ${width < 48 ? 'tiny' : width < 72 ? 'compact' : ''}`} title={label} data-column-id={lane.id} key={lane.id} style={{ left: camera.x + laneLeft, width, opacity: headerOpacity, ...colorStyle(lane.color) }} onClick={() => { const rl = samplePolyline(rawHeaderLayout.ys, rawLane.leftXs, headerY); const rr = samplePolyline(rawHeaderLayout.ys, rawLane.rightXs, headerY); canvas.move({ ...camera, x: size.width / 2 - (rl + rr) / 2 }) }}><span>{label}</span>{(!headerCollapsed.has(lane.group) && (width >= 56 || isActive)) && <small>{lane.count}</small>}</button>
        })}
      </div>

      <div className="world" style={{ transform: `translate(${camera.x}px, ${camera.y}px)` }}>
        {[{ scene: effectiveFrom, weight: 1 - rotation.angle / QUARTER_TURN, id: rotation.from, plane: 'from' }, { scene: effectiveTo, weight: rotation.angle / QUARTER_TURN, id: rotation.to, plane: 'to' }].map(({ scene, weight, id, plane }) => {
          if (weight < 0.001) return null
          const collapsed = collapsedByDimension[id]
          const column = active ? dimensionDefinition(id).columnFor(active.work) : null
          const visibleLanes = scene.lanes.filter((lane, index, all) => !collapsed.has(lane.group) || all.findIndex((l) => l.group === lane.group) === index)
          const activeLane = visibleLanes.find((lane) => column === lane.id || collapsed.has(lane.group) && scene.lanes.find((l) => l.id === column)?.group === lane.group)
          return <svg key={plane} className="column-plane-svg" width="1" height="1" aria-hidden="true" style={{ opacity: weight }}>
            {scene.bands.map((band, index) => <path key={`band-${band.id}-${index}`} className="column-band-poly" d={ribbonPath(scene.ys, band.leftXs, band.rightXs)} style={colorStyle(band.color)} />)}
            {visibleLanes.map((lane, index) => <path key={lane.id} className={`lane-field-poly ${index % 2 ? 'alternate' : ''} ${lane === activeLane ? 'active' : ''}`} d={ribbonPath(scene.ys, lane.leftXs, lane.rightXs)} style={colorStyle(lane.color)} />)}
            {visibleLanes.map((lane) => <path key={`div-${lane.id}`} className="lane-divider" d={edgePath(scene.ys, lane.leftXs)} style={colorStyle(lane.color)} />)}
            {visibleLanes.length > 0 && <path className="lane-divider" d={edgePath(scene.ys, visibleLanes.at(-1)!.rightXs)} style={colorStyle(visibleLanes.at(-1)!.color)} />}
            {activeLane && <>
              <path className="lane-divider-active" d={edgePath(scene.ys, activeLane.leftXs)} style={colorStyle(activeLane.color)} />
              <path className="lane-divider-active" d={edgePath(scene.ys, activeLane.rightXs)} style={colorStyle(activeLane.color)} />
            </>}
          </svg>
        })}
        {layout.sections.map((section, index) => <div key={section.decade} className={`decade-band ${index % 2 ? 'alternate' : ''} ${section.collapsed ? 'collapsed' : ''}`} style={{ left: displayMinX, top: section.y, width: displayMaxX - displayMinX, height: section.height }}><span className="decade-watermark" style={{ left: -displayMinX + 44 }}>{section.decade}<small>s</small></span></div>)}
        <div className="unknown-band" style={{ left: displayMinX, top: sectionsHeight, width: displayMaxX - displayMinX, height: unknownHeight }} />
        <svg className="connections" width="1" height="1" aria-hidden="true">
          {displayedWorks.filter((p) => p.y > viewportTop - 350 && p.y < viewportBottom + 350 || p.work.id === active?.work.id).map((position) => {
            const isActive = position.work.id === active?.work.id
            const endpoint = position.x + layout.cardWidth / 2 < axisX ? position.x + layout.cardWidth : position.x
            return <g key={position.work.id} className={`connection ${isActive ? 'active' : ''} ${term && !matches.has(position.work.id) ? 'faded' : ''}`} style={colorStyle(position.color)}><path d={`M ${axisX} ${position.anchorY} C ${axisX + (endpoint - axisX) * 0.4} ${position.anchorY}, ${axisX + (endpoint - axisX) * 0.6} ${position.y}, ${endpoint} ${position.y}`} /><circle cx={axisX} cy={position.anchorY} r={isActive ? 5 : 3} className={position.work.start.length === 4 ? 'approximate-point' : ''} /><circle cx={endpoint} cy={position.y} r="2" /></g>
          })}
        </svg>
        <div className="cards">{displayedWorks.map((position) => <WorkCard key={position.work.id} position={position} cardWidth={layout.cardWidth} cardHeight={layout.cardHeight} cardScale={layout.cardScale} zIndex={position.zIndex} active={position.work.id === active?.work.id} faded={!!term && !matches.has(position.work.id)} expanded={selected?.id === position.work.id} closing={selected?.id === position.work.id && detailClosing} rotating={rotation.running} onHover={setActiveId} onOpen={openWork} onClose={closeDetail} onClosed={finishDetail} onProgress={detailProgress} />)}</div>
      </div>

      <div className="world fixed-time-axis" style={{ transform: `translate(${size.width / 2}px, ${camera.y}px)` }}>
        <svg className="connections" width="1" height="1" aria-hidden="true">
          <line className="time-spine-halo" x1="0" x2="0" y1="0" y2={layout.height} />
          {layout.sections.flatMap((section) => section.collapsed ? [] : Array.from({ length: section.years * 12 }, (_, index) => {
            const y = section.y + 74 + index / 12 * layout.yearHeight
            return <line key={`halo-${section.decade}-${index}`} className={index % 12 === 0 ? 'year-tick-halo' : 'month-tick-halo'} x1={index % 12 === 0 ? -12 : -4} x2={index % 12 === 0 ? 12 : 4} y1={y} y2={y} />
          }))}
          <line className="time-spine" x1="0" x2="0" y1="0" y2={layout.height} />
          {layout.sections.flatMap((section) => section.collapsed ? [] : Array.from({ length: section.years * 12 }, (_, index) => {
            const y = section.y + 74 + index / 12 * layout.yearHeight
            return <line key={`${section.decade}-${index}`} className={index % 12 === 0 ? 'year-tick' : 'month-tick'} x1={index % 12 === 0 ? -12 : -4} x2={index % 12 === 0 ? 12 : 4} y1={y} y2={y} />
          }))}
          {activeDates.map((date) => <g key={date} className="chapter-marker" transform={`translate(0 ${dateY(date, layout.sections, layout.yearHeight)})`}><circle className="chapter-halo" r="11" /><circle r="4" /></g>)}
        </svg>
        <div className="year-labels">{layout.sections.flatMap((section) => section.collapsed
          ? [<button key={section.decade} data-ui className={`year-label collapsed-year ${[...activeYears].some((year) => year >= section.decade && year < section.decade + 10) ? 'active' : ''}`} style={{ top: section.y + 82 }} onClick={() => collapseDecade(section.decade)} aria-label={loc.action(true, loc.decade(section.decade))}>{section.decade}s<Plus size={12} /></button>]
          : Array.from({ length: section.years }, (_, index) => <span key={section.startYear + index} data-year={section.startYear + index} className={`year-label ${(section.startYear + index) % 10 === 0 || index === 0 ? 'decade-year' : ''} ${activeYears.has(section.startYear + index) ? 'active' : ''}`} style={{ top: section.y + 74 + index * layout.yearHeight }}>{section.startYear + index}</span>))}<span className={`year-label unknown-label ${active && !active.work.start ? 'active' : ''}`} style={{ top: sectionsHeight + 90 }}>{t('unknownDate')}</span></div>
      </div>

      {term && <button className="search-filter" data-ui aria-label={t('clearSearch')} onClick={() => { setQuery(''); setSearchOpen(false) }}><Check size={14} />{matches.size} / {catalog.works.length}<X size={14} /></button>}
    </div>
    {selected && <div className="detail-scrim" ref={scrimRef} onClick={closeDetail} aria-hidden="true" />}
  </main>
}
