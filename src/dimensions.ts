import { relationship, relationshipGroups } from './data'
import type { Catalog, Group, Work } from './types'

export interface DimensionDefinition {
  id: string
  label: string
  icon: 'columns' | 'layers'
  axisBefore: string
  groups: (data: Catalog) => Group[]
  columns: (data: Catalog) => { id: string; label: string; group: string }[]
  columnFor: (work: Work) => string
}

// New dimensions only need a definition here; the canvas and layout remain shared.
export const dimensions: DimensionDefinition[] = [
  {
    id: 'magazine', label: '杂志', icon: 'columns', axisBefore: 'mag-09',
    groups: (data) => data.groups,
    columns: (data) => data.magazines,
    columnFor: (work) => work.magazine,
  },
  {
    id: 'relationship', label: '关系分类', icon: 'layers', axisBefore: 'ambiguous',
    groups: () => relationshipGroups,
    columns: () => relationshipGroups.map((group) => ({ ...group, group: group.id })),
    columnFor: relationship,
  },
]

export function dimensionDefinition(id: string) {
  const definition = dimensions.find((d) => d.id === id)
  if (!definition) throw new Error(`Unknown dimension: ${id}`)
  return definition
}
