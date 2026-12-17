import { ACCENTS, type SiteData } from './types'

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export function validateSiteData(data: SiteData): string[] {
  const errors: string[] = []
  const categoryIds = new Set(data.categories.map((c) => c.id))
  const seenIds = new Set<string>()

  for (const [i, category] of data.categories.entries()) {
    if (!ACCENTS.includes(category.accent)) {
      errors.push(`categories[${i}] (${category.id}): unknown accent "${category.accent}"`)
    }
  }

  for (const [i, site] of data.sites.entries()) {
    const label = `sites[${i}] (${site.id || 'no id'})`

    for (const field of ['id', 'name', 'url', 'category', 'shortDescription'] as const) {
      if (site[field].trim() === '') errors.push(`${label}: "${field}" is empty`)
    }

    if (!SLUG.test(site.id)) {
      errors.push(`${label}: id must be a lowercase slug like "khan-academy"`)
    }
    if (seenIds.has(site.id)) errors.push(`${label}: duplicate id "${site.id}"`)
    seenIds.add(site.id)

    try {
      const { protocol } = new URL(site.url)
      if (protocol !== 'https:' && protocol !== 'http:') {
        errors.push(`${label}: url must start with http or https`)
      }
    } catch {
      errors.push(`${label}: url is not a valid URL`)
    }

    // The icon is optional, but when present it ends up in an <img src>, so it gets the same check as url.
    if (site.icon !== undefined) {
      try {
        const { protocol } = new URL(site.icon)
        if (protocol !== 'https:' && protocol !== 'http:') {
          errors.push(`${label}: icon must start with http or https`)
        }
      } catch {
        errors.push(`${label}: icon is not a valid URL`)
      }
    }

    if (!categoryIds.has(site.category)) {
      errors.push(`${label}: unknown category "${site.category}"`)
    }
  }

  return errors
}