import { describe, expect, it } from 'vitest'
import { findSite } from './findSite'
import type { SiteData } from './types'

const data: SiteData = {
  categories: [{ id: 'math', name: 'Math', accent: 'blue' }],
  sites: [{ id: 'khan', name: 'Khan', url: 'https://example.com', category: 'math', shortDescription: 'x' }],
}

describe('findSite', () => {
  it('finds a site by id', () => {
    expect(findSite(data, 'khan')?.name).toBe('Khan')
  })
  it('returns undefined for an unknown id', () => {
    expect(findSite(data, 'typo')).toBeUndefined()
  })
  it('returns undefined for a missing id', () => {
    expect(findSite(data, undefined)).toBeUndefined()
    expect(findSite(data, '')).toBeUndefined()
  })
  it('does not match by prototype property names', () => {
    expect(findSite(data, 'constructor')).toBeUndefined()
  })
})
