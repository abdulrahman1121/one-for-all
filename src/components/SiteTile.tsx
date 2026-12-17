import { getMonogram } from '../data/monogram'
import type { Site } from '../data/types'
import styles from './SiteTile.module.css'

export default function SiteTile({ site }: { site: Site }) {
  return (
    <article className={styles.tile}>
      <div className={styles.monogram} aria-hidden="true">
        {getMonogram(site.name)}
      </div>
      <div>
        <h3 className={styles.name}>{site.name}</h3>
        <p className={styles.description}>{site.shortDescription}</p>
      </div>
    </article>
  )
}
