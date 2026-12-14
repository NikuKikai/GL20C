import { loadCatalog, saveCatalog } from './catalog.mjs'

const data = await loadCatalog()
await saveCatalog(data)
console.log(`Saved ${data.works.length} works in decade files.`)
