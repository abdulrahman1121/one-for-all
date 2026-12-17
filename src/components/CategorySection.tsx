import type { CSSProperties } from 'react'
import type { Category, Site } from '../data/types'
import SiteTile from './SiteTile'
import styles from './CategorySection.module.css'

interface Props {
  category: Category
  sites: Site[]
}

export default function CategorySection({ category, sites }: Props) {
  // The accent name from sites.json becomes a CSS variable the tiles read.
  const style = { '--section-accent': `var(--accent-${category.accent})` } as CSSProperties
  return (
    <section className={styles.section} id={category.id} style={style} aria-labelledby={`${category.id}-title`}>
      <h2 className={styles.title} id={`${category.id}-title`}>
        {category.name}
      </h2>
      {sites.length === 0 ? (
        <p className={styles.empty}>No sites in this category yet.</p>
      ) : (
        <div className={styles.grid}>
          {sites.map((site) => (
            <SiteTile key={site.id} site={site} />
          ))}
        </div>
      )}
    </section>
  )
}
