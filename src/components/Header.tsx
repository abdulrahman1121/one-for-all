import { Link } from 'react-router'
import type { Category } from '../data/types'
import type { Theme } from '../theme/themeStorage'
import ThemeToggle from './ThemeToggle'
import styles from './Header.module.css'

interface Props {
  categories: Category[]
  theme: Theme
  onToggleTheme: () => void
}

export default function Header({ categories, theme, onToggleTheme }: Props) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        {/* A router Link (not #top) so it also works from the 404 page. */}
        <Link className={styles.brand} to="/" onClick={() => window.scrollTo({ top: 0 })}>
          One for All
        </Link>
        {/* No categories (the 404 page) means no nav; the empty spacer keeps the toggle on the right. */}
        {categories.length > 0 ? (
          <nav className={styles.nav} aria-label="Categories">
            <ul>
              {categories.map((category) => (
                <li key={category.id}>
                  <a href={`#${category.id}`}>{category.name}</a>
                </li>
              ))}
            </ul>
          </nav>
        ) : (
          <div className={styles.nav} />
        )}
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </header>
  )
}
