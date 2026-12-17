import CategorySection from './components/CategorySection'
import Header from './components/Header'
import Hero from './components/Hero'
import { siteData } from './data/sites'
import { useTheme } from './theme/useTheme'
import styles from './App.module.css'

export default function App() {
  const { theme, toggle } = useTheme()
  return (
    <>
      <a className={styles.skip} href="#categories">
        Skip to the sites
      </a>
      <Header categories={siteData.categories} theme={theme} onToggleTheme={toggle} />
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
    </>
  )
}
