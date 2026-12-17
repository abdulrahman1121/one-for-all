import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { AppRoutes } from './App'

// Server-render the route table at a URL and look at the HTML. Effects (showModal) do not run
// here, but which components render for which URL is exactly what the routes decide.
function renderAt(url: string): string {
  return renderToString(
    <MemoryRouter initialEntries={[url]}>
      <AppRoutes theme="light" onToggleTheme={() => {}} />
    </MemoryRouter>,
  )
}

describe('routes', () => {
  it('/ shows the page and no card', () => {
    const html = renderAt('/')
    expect(html).toContain('Pick a place.')
    expect(html).not.toContain('<dialog')
  })

  it('/s/<known id> shows the page and the card on top', () => {
    const html = renderAt('/s/vitals')
    expect(html).toContain('Pick a place.')
    expect(html).toContain('<dialog')
    expect(html).toContain('doctor-vitals-ghy3.vercel.app') // the Visit button
    expect(html).toContain('target="_blank"')
    expect(html).toContain('rel="noopener noreferrer"')
  })

  it('/s/<unknown id> shows the full 404 page, no page and no card', () => {
    const html = renderAt('/s/typo')
    expect(html).toContain('We couldn')
    expect(html).not.toContain('Pick a place.')
    expect(html).not.toContain('<dialog')
  })

  it('any other path shows the 404 page', () => {
    const html = renderAt('/hello')
    expect(html).toContain('We couldn')
    expect(html).not.toContain('<dialog')
  })

  it('every tile links to its card route', () => {
    const html = renderAt('/')
    expect(html).toContain('href="/s/vitals"')
  })
})
