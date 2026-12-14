import type { RelatedLink, RelatedLinkCategory } from './types'

export function collectionTitle(value: string) {
  const title = value.trim()
  return !title || /^『[\s\S]*』$/.test(title) ? title : `『${title}』`
}

export function relatedLinkGroups(links: RelatedLink[]) {
  const seen = new Set<string>()
  const groups: { category: RelatedLinkCategory; links: RelatedLink[] }[] = []
  for (const category of ['shop', 'review', 'reference'] as const) {
    const entries = links.filter((link) => {
      if (link.category !== category) return false
      try {
        const url = new URL(link.url)
        if (!['http:', 'https:'].includes(url.protocol) || seen.has(url.href)) return false
        seen.add(url.href)
        return true
      } catch { return false }
    })
    if (entries.length) groups.push({ category, links: entries })
  }
  return groups
}
