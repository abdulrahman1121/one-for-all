import { describe, expect, it } from 'vitest'
import raw from './sites.json'
import type { SiteData } from './types'
import { validateSiteData } from './validateSiteData'

const valid: SiteData = {
  categories: [{ id: 'science', name: 'Science', accent: 'blue' }],
  sites: [
    {
      id: 'vitals',
      name: 'Vitals',
      url: 'https://example.com/',
      category: 'science',
      shortDescription: 'Quizzes.',
    },
  ],
}

const withSite = (patch: Partial<SiteData['sites'][number]>): SiteData => ({
  ...valid,
  sites: [{ ...valid.sites[0], ...patch }],
})

describe('validateSiteData', () => {
  it('accepts valid data', () => {
    expect(validateSiteData(valid)).toEqual([])
  })

  it('accepts the real sites.json', () => {
    expect(validateSiteData(raw)).toEqual([])
  })

  it('rejects duplicate ids', () => {
    const dup: SiteData = { ...valid, sites: [valid.sites[0], valid.sites[0]] }
    expect(validateSiteData(dup)).toHaveLength(1)
  })

  it('rejects javascript: urls', () => {
    expect(validateSiteData(withSite({ url: 'javascript:alert(1)' }))).toHaveLength(1)
  })

  it('rejects text that is not a url', () => {
    expect(validateSiteData(withSite({ url: 'not a url' }))).toHaveLength(1)
  })

  it('rejects an unknown category', () => {
    expect(validateSiteData(withSite({ category: 'nope' }))).toHaveLength(1)
  })

  it('rejects an unknown accent', () => {
    const bad: SiteData = { ...valid, categories: [{ id: 'science', name: 'Science', accent: 'neon' }] }
    expect(validateSiteData(bad)).toHaveLength(1)
  })

  it('accepts a site with a valid icon url', () => {
    expect(validateSiteData(withSite({ icon: 'https://example.com/icon.svg' }))).toEqual([])
  })

  it('rejects an icon that is not an http(s) url', () => {
    expect(validateSiteData(withSite({ icon: 'javascript:alert(1)' }))).toHaveLength(1)
    expect(validateSiteData(withSite({ icon: 'data:image/svg+xml,<svg/>' }))).toHaveLength(1)
    expect(validateSiteData(withSite({ icon: 'not a url' }))).toHaveLength(1)
    expect(validateSiteData(withSite({ icon: '' }))).toHaveLength(1)
  })

  it('rejects an empty name', () => {
    expect(validateSiteData(withSite({ name: '  ' }))).toHaveLength(1)
  })
})