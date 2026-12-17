import raw from './sites.json'
import type { SiteData } from './types'
import { validateSiteData } from './validateSiteData'

// Validate once, when this module is first imported. Bad data throws here,
// so the app never renders an unchecked url or a site with a missing category.
const errors = validateSiteData(raw)
if (errors.length > 0) {
  throw new Error(`Invalid sites.json:\n- ${errors.join('\n- ')}`)
}

export const siteData: SiteData = raw
