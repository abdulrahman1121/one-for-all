export type Theme = 'light' | 'dark'

const KEY = 'theme'

export function readStoredTheme(storage: Pick<Storage, 'getItem'>): Theme | null {
  try {
    const value = storage.getItem(KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    // Storage can throw when blocked (private mode, disabled cookies).
    return null
  }
}

export function saveTheme(storage: Pick<Storage, 'setItem'>, theme: Theme): boolean {
  try {
    storage.setItem(KEY, theme)
    return true
  } catch {
    return false
  }
}

export function resolveTheme(stored: Theme | null, systemPrefersDark: boolean): Theme {
  return stored ?? (systemPrefersDark ? 'dark' : 'light')
}
