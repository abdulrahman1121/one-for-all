import { siteData } from './data/sites'

// Plain unstyled list to prove the data flows into React.
// The real page (hero, tiles, card route) arrives on later branches.
export default function App() {
  return (
    <main>
      <h1>One for All</h1>
      {siteData.categories.map((category) => {
        const sites = siteData.sites.filter((s) => s.category === category.id)
        return (
          <section key={category.id}>
            <h2>{category.name}</h2>
            {sites.length === 0 ? (
              <p>No sites in this category yet.</p>
            ) : (
              <ul>
                {sites.map((site) => (
                  <li key={site.id}>
                    <strong>{site.name}</strong>: {site.shortDescription}
                  </li>
                ))}
              </ul>
            )}
          </section>
        )
      })}
    </main>
  )
}
