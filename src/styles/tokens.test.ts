/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { contrastRatio } from '../theme/contrast'

// Read the file directly: Vitest blanks out imported .css files, even with ?raw.
const css = readFileSync(new URL('./tokens.css', import.meta.url), 'utf8')

// Pull `--name: #rrggbb;` pairs out of the CSS block that starts with `selector {`.
function readBlock(selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`)
  if (start === -1) throw new Error(`tokens.css has no "${selector}" block`)
  const body = css.slice(start, css.indexOf('}', start))
  const tokens: Record<string, string> = {}
  for (const [, name, value] of body.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    tokens[name] = value
  }
  return tokens
}

const light = readBlock(':root')
// Dark values override the light ones; anything the dark block does not set stays light.
const dark = { ...light, ...readBlock(":root[data-theme='dark']") }

// [text token, background token, minimum ratio]. WCAG AA: 4.5 for normal text, 3 for large text.
const pairs: [string, string, number][] = [
  ['text', 'bg', 4.5],
  ['text', 'panel', 4.5],
  ['text-muted', 'bg', 4.5],
  ['text-muted', 'panel', 4.5],
  ['link', 'bg', 4.5],
  ['link', 'panel', 4.5],
  ['accent-blue', 'bg', 4.5],
  ['accent-blue', 'panel', 4.5],
  ['accent-mint', 'bg', 4.5],
  ['accent-mint', 'panel', 4.5],
  ['accent-spark', 'bg', 4.5],
  ['accent-spark', 'panel', 4.5],
  ['on-accent', 'accent-blue', 4.5],
  ['on-accent', 'accent-mint', 4.5],
  ['on-accent', 'accent-spark', 4.5],
  ['hero-text', 'hero-from', 4.5],
  ['hero-text', 'hero-to', 4.5],
  ['hero-muted', 'hero-from', 4.5],
  ['hero-muted', 'hero-to', 4.5],
  ['hero-button-text', 'hero-button-bg', 4.5],
  ['hero-highlight', 'hero-from', 3], // headline highlight is large text
  ['hero-highlight', 'hero-to', 3],
]

describe('design token contrast', () => {
  it('finds the tokens it checks', () => {
    for (const name of new Set(pairs.flat().filter((x) => typeof x === 'string'))) {
      expect(light[name as string], `--${name} missing from tokens.css`).toBeDefined()
    }
  })

  for (const [themeName, tokens] of [['light', light], ['dark', dark]] as const) {
    describe(themeName, () => {
      for (const [fg, bg, min] of pairs) {
        it(`--${fg} on --${bg} is at least ${min}:1`, () => {
          expect(contrastRatio(tokens[fg], tokens[bg])).toBeGreaterThanOrEqual(min)
        })
      }
    })
  }
})
