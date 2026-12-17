import { Outlet, useMatch } from 'react-router'
import { findSite } from '../data/findSite'
import { siteData } from '../data/sites'
import type { Theme } from '../theme/themeStorage'
import styles from '../App.module.css'
import CategorySection from './CategorySection'
import Header from './Header'
import Hero from './Hero'
import NotFound from './NotFound'

interface Props {
  theme: Theme
  onToggleTheme: () => void
}

// The long page. The card route (/s/:id) renders into <Outlet /> on top of it.
export default function HomePage({ theme, onToggleTheme }: Props) {
  const cardMatch = useMatch('/s/:id')
  // /s/typo: the id matched the route but no site has it, so show the full 404 page instead.
  if (cardMatch && !findSite(siteData, cardMatch.params.id)) {
    return (
      <>
        <Header categories={[]} theme={theme} onToggleTheme={onToggleTheme} />
        <NotFound />
      </>
    )
  }
  return (
    <>
      <a className={styles.skip} href="#categories">
        Skip to the sites
      </a>
      <Header categories={siteData.categories} theme={theme} onToggleTheme={onToggleTheme} />
      <main>
        <Hero />
        <div className={styles.content} id="categories">
          {siteData.categories.map((category) => (
            <CategorySection
              key={category.id}
              category={category}
              sites={siteData.sites.filter((site) => site.category === category.id)}
            />
          ))}
        </div>
      </main>
      <Outlet />
    </>
  )
}
