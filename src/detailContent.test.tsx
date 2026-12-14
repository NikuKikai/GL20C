import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import Detail from './Detail'
import { LocaleProvider } from './i18n'
import { sourceCatalog } from './data'
import { collectionTitle, relatedLinkGroups } from './detailContent'

beforeEach(() => {
  vi.stubGlobal('localStorage', { getItem: () => 'zh', setItem: () => {} })
})
afterEach(() => vi.unstubAllGlobals())

describe('detail content', () => {
  it('quotes collection names without adding a second pair', () => {
    expect(collectionTitle(' Sweet&Bitter ')).toBe('『Sweet&Bitter』')
    expect(collectionTitle('『Sweet&Bitter』')).toBe('『Sweet&Bitter』')
    expect(collectionTitle('')).toBe('')
  })

  it('groups explicit links in reading order and rejects duplicates and unsafe URLs', () => {
    expect(relatedLinkGroups([
      { category: 'review', label: 'Review', url: 'https://example.com/review' },
      { category: 'shop', label: 'Shop', url: 'https://example.com/book' },
      { category: 'reference', label: 'Duplicate', url: 'https://example.com/book' },
      { category: 'reference', label: 'Unsafe', url: 'javascript:alert(1)' },
    ]).map((group) => [group.category, group.links.map((link) => link.label)])).toEqual([
      ['shop', ['Shop']], ['review', ['Review']],
    ])
  })

  it('puts synopsis evidence after the text and keeps field evidence out of related links', () => {
    const work = sourceCatalog.works.find((item) => item.id === 'work-093')!
    const html = renderToStaticMarkup(<LocaleProvider><Detail work={{ ...work, collection: 'Test collection', links: [
      { category: 'shop', label: 'Test shop', url: 'https://example.com/book' },
      { category: 'review', label: 'Test review', url: 'https://example.com/review' },
    ] }} onClose={() => {}} /></LocaleProvider>)
    const synopsis = html.match(/<div class="detail-summary[\s\S]*?<\/section>/)![0]
    expect(synopsis.indexOf(work.summary)).toBeLessThan(synopsis.indexOf('source-popover-wrap'))
    expect(synopsis).toContain(work.sources!.summary![0])
    expect(html).toContain('『Test collection』')
    const related = html.slice(html.indexOf('<h2>相关链接</h2>'))
    expect(related).toContain('<h3>商店</h3>')
    expect(related).toContain('<h3>评论</h3>')
    expect(related).not.toContain('occult-atoaji')
    expect(related).not.toContain(work.cover_source)
    expect(related).not.toContain(work.debut!.sources[0])
  })

  it('archives imported private summaries and publishes only sourced replacements', () => {
    const archived = sourceCatalog.works.filter((work) => work.original?.summary)
    expect(archived).toHaveLength(28)
    for (const work of sourceCatalog.works) {
      if (work.summary) {
        expect(work.sources?.summary?.length).toBeGreaterThan(0)
        expect(work.summary).not.toBe(work.original?.summary)
      }
    }
    const work = sourceCatalog.works.find((item) => item.id === 'work-058')!
    expect(work.summary).toBe('')
    const html = renderToStaticMarkup(<LocaleProvider><Detail work={work} onClose={() => {}} /></LocaleProvider>)
    expect(html).not.toContain(work.original!.summary!)
    expect(html).not.toContain('<h2>概要</h2>')
  })
})
