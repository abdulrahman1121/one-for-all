import { describe, expect, it } from 'vitest'
import { getMonogram } from './monogram'

describe('getMonogram', () => {
  it('uses the first letters of two words', () => {
    expect(getMonogram('Game Genie')).toBe('GG')
  })

  it('splits camelCase names', () => {
    expect(getMonogram('SuperDriver')).toBe('SD')
  })

  it('uses the first two letters of a single word', () => {
    expect(getMonogram('Vitals')).toBe('VI')
  })

  it('handles one-letter names and extra spaces', () => {
    expect(getMonogram('X')).toBe('X')
    expect(getMonogram('  khan   academy ')).toBe('KA')
  })

  it('does not cut accented letters or emoji in half', () => {
    expect(getMonogram('Édu')).toBe('ÉD')
    expect(getMonogram('🚀 Rocket')).toBe('🚀R')
  })

  it('returns a placeholder for an empty name', () => {
    expect(getMonogram('')).toBe('?')
    expect(getMonogram('   ')).toBe('?')
  })
})
