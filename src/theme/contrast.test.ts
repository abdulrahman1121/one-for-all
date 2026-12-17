import { describe, expect, it } from 'vitest'
import { contrastRatio } from './contrast'

describe('contrastRatio', () => {
  it('is 21 for black on white', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 5)
  })

  it('is 1 for identical colors', () => {
    expect(contrastRatio('#0777be', '#0777be')).toBeCloseTo(1, 5)
  })

  it('does not depend on argument order', () => {
    expect(contrastRatio('#002060', '#ffffff')).toBeCloseTo(contrastRatio('#ffffff', '#002060'), 10)
  })

  it('matches a known value: navy on white is about 15.27', () => {
    expect(contrastRatio('#002060', '#ffffff')).toBeCloseTo(15.27, 1)
  })

  it('throws on a color that is not #rrggbb', () => {
    expect(() => contrastRatio('blue', '#ffffff')).toThrow()
    expect(() => contrastRatio('#fff', '#ffffff')).toThrow()
  })
})
