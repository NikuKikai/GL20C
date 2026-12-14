export interface Chapter { date: string; title: string; release_date?: string; sources?: string[] }
export type RelatedLinkCategory = 'shop' | 'review' | 'reference'
export interface RelatedLink { url: string; label: string; category: RelatedLinkCategory }
export type InformationField = 'title' | 'author' | 'start' | 'release_date' | 'magazine_label' | 'issue_start' | 'end' | 'volumes' | 'chapter_count' | 'collection' | 'summary' | 'publication_details' | 'notes' | 'debut_notes' | 'romance' | 'protagonist' | 'adult' | 'cover'
export interface Debut {
  status: 'release_confirmed' | 'issue_confirmed' | 'partial' | 'conflict' | 'not_applicable'
  issue_date: string
  release_date: string
  checked_at: string
  notes: string
  sources: string[]
}
export interface Work {
  id: string
  title: string
  author: string
  start: string
  end: string
  date_basis: string
  magazine: string
  magazine_label: string
  issue_start: string
  issue_end: string
  volumes: string
  chapter_count: string
  collection: string
  summary: string
  notes: string
  publication_details: string
  romance: string
  protagonist: string
  adult: string
  verified: string
  cover: string
  cover_source: string
  cover_image_url: string
  cover_edition?: string
  cover_blur?: boolean
  detail_image?: string
  debut?: Debut
  original?: Record<string, string>
  sources?: Partial<Record<InformationField, string[]>>
  links: RelatedLink[]
  chapters: Chapter[]
}
export interface Group { id: string; label: string; color: string }
export interface Magazine { id: string; label: string; group: string; frequency: string }
export interface Catalog { schema_version: number; groups: Group[]; magazines: Magazine[]; works: Work[] }
export type Dimension = string
export interface Camera { x: number; y: number; zoom: number }
