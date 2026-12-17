import type { Site, SiteData } from './types'

// Looks a site up by the id taken from the URL (/s/<id>). Returns undefined for a missing
// or unknown id, so the caller must decide what to show instead of crashing on undefined.
export function findSite(data: SiteData, id: string | undefined): Site | undefined {
  if (!id) return undefined
  return data.sites.find((site) => site.id === id)
}
