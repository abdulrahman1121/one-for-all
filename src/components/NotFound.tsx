import { Link } from 'react-router'
import styles from './NotFound.module.css'

export default function NotFound() {
  return (
    <main className={styles.page}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>We couldn&rsquo;t find that page</h1>
      <p className={styles.text}>The link may be mistyped, or the site may have been removed.</p>
      <Link className={styles.home} to="/">
        Back to all sites
      </Link>
    </main>
  )
}
