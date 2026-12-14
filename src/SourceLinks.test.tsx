import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import SourceLinks, { sourceUrls } from './SourceLinks'
import Detail from './Detail'
import { LocaleProvider } from './i18n'
import { catalog } from './data'

beforeEach(() => {
  vi.stubGlobal('localStorage', { getItem: () => 'zh', setItem: () => {} })
})
afterEach(() => vi.unstubAllGlobals())

describe('field source links', () => {
  it('rejects unsafe URLs, removes duplicates, and keeps evidence order', () => {
    expect(sourceUrls(['javascript:alert(1)', 'https://example.com/issue', 'local', 'https://example.com/issue', 'http://example.com/release'])).toEqual(['https://example.com/issue', 'http://example.com/release'])
  })
  it('renders no icon for missing evidence and labels a verified source accessibly', () => {
    expect(renderToStaticMarkup(<LocaleProvider><SourceLinks label="First issue" /></LocaleProvider>)).toBe('')
    const html = renderToStaticMarkup(<LocaleProvider><SourceLinks label="First issue" urls={['https://example.com/issue']} /></LocaleProvider>)
    expect(html).toContain('href="https://example.com/issue"')
    expect(html).toContain('target="_blank"')
    expect(html).toContain('aria-label=')
    expect(html).toContain('First issue')
  })
  it('places debut research notes and citations inside the caption popover and formats release/end dates consistently', () => {
    const work = catalog.works.find((item) => item.id === 'work-018')!
    const html = renderToStaticMarkup(<LocaleProvider><Detail work={{ ...work, notes: 'PERSONAL_NOTE_MARKER' }} onClose={() => {}} /></LocaleProvider>)
    const terms = [...html.matchAll(/<dt>(.*?)<\/dt>/g)].map((match) => match[1])
    const values = [...html.matchAll(/<dd>(.*?)<\/dd>/g)].map((match) => match[1])
    expect(terms[0]).toContain(work.sources!.issue_start![0])
    expect(terms[0]).toContain(work.sources!.release_date![0])
    expect(terms[0]).toContain(work.debut!.notes)
    expect(values[0]).toContain(`『${work.magazine_label}』`)
    expect(values[0]).toContain('(7月28日发行)')
    expect(values[0]).not.toContain('source-popover')
    expect(values[1]).toContain('1978年7、8号')
    expect(values).toHaveLength(4)
    expect(html).not.toContain('<h2>初出核对</h2>')
    expect(html).not.toContain('PERSONAL_NOTE_MARKER')
  })
})
