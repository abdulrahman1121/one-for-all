import { describe, expect, it } from 'vitest'
import { siteData } from './sites'

describe('siteData loader', () => {
  it('loads without throwing and exposes all sites', () => {
    expect(siteData.sites.length).toBeGreaterThan(0)
    expect(siteData.categories.length).toBeGreaterThan(0)
  })
})
