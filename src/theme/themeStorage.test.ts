import { describe, expect, it } from 'vitest'
import { readStoredTheme, resolveTheme, saveTheme } from './themeStorage'

const throwing = () => {
  throw new Error('SecurityError')
}

describe('readStoredTheme', () => {
  it('returns a saved light or dark value', () => {
    expect(readStoredTheme({ getItem: () => 'dark' })).toBe('dark')
    expect(readStoredTheme({ getItem: () => 'light' })).toBe('light')
  })

  it('returns null when nothing is saved', () => {
    expect(readStoredTheme({ getItem: () => null })).toBeNull()
  })

  it('ignores a value that is not light or dark', () => {
    expect(readStoredTheme({ getItem: () => 'purple' })).toBeNull()
  })

  it('returns null instead of crashing when storage is blocked', () => {
    expect(readStoredTheme({ getItem: throwing })).toBeNull()
  })
})

describe('saveTheme', () => {
  it('returns true and stores the value', () => {
    let saved = ''
    expect(saveTheme({ setItem: (_k, v) => void (saved = v) }, 'dark')).toBe(true)
    expect(saved).toBe('dark')
  })

  it('returns false instead of crashing when storage is blocked', () => {
    expect(saveTheme({ setItem: throwing }, 'dark')).toBe(false)
  })
})

describe('resolveTheme', () => {
  it('prefers the saved choice over the system setting', () => {
    expect(resolveTheme('light', true)).toBe('light')
    expect(resolveTheme('dark', false)).toBe('dark')
  })

  it('falls back to the system setting', () => {
    expect(resolveTheme(null, true)).toBe('dark')
    expect(resolveTheme(null, false)).toBe('light')
  })
})
