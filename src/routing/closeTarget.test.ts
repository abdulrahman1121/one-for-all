import { describe, expect, it } from 'vitest'
import { closeTarget } from './closeTarget'

describe('closeTarget', () => {
  it('goes back when the card was opened by a click inside the app', () => {
    expect(closeTarget('k3j9d2')).toBe('back')
  })
  it('goes home when the card is the first history entry (a shared link)', () => {
    expect(closeTarget('default')).toBe('home')
  })
  it('goes home when the key is empty, never trusting navigate(-1)', () => {
    expect(closeTarget('')).toBe('home')
  })
})
