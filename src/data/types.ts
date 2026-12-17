// The shape of src/data/sites.json. Every field is required for now.
export interface Category {
  id: string // url-safe slug, e.g. "science-medicine"
  name: string // display name, e.g. "Science and medicine"
}

export interface Site {
  id: string // url-safe slug, used in the card route: /s/<id>
  name: string
  url: string // the external learning site (http or https)
  category: string // must match a Category.id
  shortDescription: string
}

export interface SiteData {
  categories: Category[]
  sites: Site[]
}
