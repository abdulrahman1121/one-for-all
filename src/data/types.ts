// The shape of src/data/sites.json. Every field is required for now.

// Accent color names a category may use. Each one is a CSS variable (--accent-<name>) in tokens.css.
export const ACCENTS: readonly string[] = ['blue', 'mint', 'spark']

export interface Category {
  id: string // url-safe slug, e.g. "science-medicine"
  name: string // display name, e.g. "Science and medicine"
  accent: string // one of ACCENTS
}

export interface Site {
  id: string // url-safe slug, used in the card route: /s/<id>
  name: string
  url: string // the external learning site (http or https)
  category: string // must match a Category.id
  shortDescription: string
  icon?: string // optional http(s) URL of the site's own icon; tiles show a monogram only if it is missing or fails
}

export interface SiteData {
  categories: Category[]
  sites: Site[]
}
