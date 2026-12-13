import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import SourceLinks, { sourceUrls } from './SourceLinks'
import Detail from './Detail'
import { LocaleProvider } from './i18n'
import { catalog } from './data'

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
  it('places the release and issue citations next to their own metadata values', () => {
    const work = catalog.works.find((item) => item.id === 'work-018')!
    const html = renderToStaticMarkup(<LocaleProvider><Detail work={work} onClose={() => {}} /></LocaleProvider>)
    const values = [...html.matchAll(/<dd>(.*?)<\/dd>/g)].map((match) => match[1])
    expect(values[1]).toContain(work.sources!.release_date![0])
    expect(values[1]).not.toContain(work.sources!.issue_start![0])
    expect(values[3]).toContain(work.sources!.issue_start![0])
    expect(values[3]).not.toContain(work.sources!.release_date![0])
  })
})
