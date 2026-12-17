import { useState } from 'react'
import { Link } from 'react-router'
import { getMonogram } from '../data/monogram'
import type { Site } from '../data/types'
import styles from './SiteTile.module.css'

export default function SiteTile({ site }: { site: Site }) {
  // If the site's own icon fails to load (moved, blocked, site down), drop it and keep the monogram.
  const [iconFailed, setIconFailed] = useState(false)
  return (
    // A real link: cmd-click, "copy link" and "open in new tab" all work, and it is keyboard-focusable.
    <Link className={styles.tile} to={`/s/${site.id}`}>
      <div className={styles.monogram} aria-hidden="true">
        {getMonogram(site.name)}
      </div>
      <div>
        <h3 className={styles.name}>
          {site.name}
          {site.icon && !iconFailed && (
            <img
              className={styles.icon}
              src={site.icon}
              alt=""
              width={20}
              height={20}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setIconFailed(true)}
            />
          )}
        </h3>
        <p className={styles.description}>{site.shortDescription}</p>
      </div>
    </Link>
  )
}
