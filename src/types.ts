export interface Chapter { date: string; title: string }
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
  links: string[]
  chapters: Chapter[]
}
export interface Group { id: string; label: string; color: string }
export interface Magazine { id: string; label: string; group: string; frequency: string }
export interface Catalog { schema_version: number; groups: Group[]; magazines: Magazine[]; works: Work[] }
export type Dimension = string
export interface Camera { x: number; y: number; zoom: number }
