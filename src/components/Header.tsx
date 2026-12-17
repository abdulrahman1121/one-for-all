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
        <a className={styles.brand} href="#top">
          One for All
        </a>
        <nav className={styles.nav} aria-label="Categories">
          <ul>
            {categories.map((category) => (
              <li key={category.id}>
                <a href={`#${category.id}`}>{category.name}</a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </header>
  )
}
