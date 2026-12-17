import { useCallback, useEffect, useState } from 'react'
import { readStoredTheme, resolveTheme, saveTheme, type Theme } from './themeStorage'

// Even reading window.localStorage can throw when storage is blocked,
// so that access happens inside a try and falls back to a storage that remembers nothing.
const noStorage: Pick<Storage, 'getItem' | 'setItem'> = {
  getItem: () => null,
  setItem: () => {
    throw new Error('storage unavailable')
  },
}

function getStorage(): Pick<Storage, 'getItem' | 'setItem'> {
  try {
    return window.localStorage
  } catch {
    return noStorage
  }
}

function initialTheme(): Theme {
  // index.html already chose a theme before first paint; start from it so React and the page agree.
  const applied = document.documentElement.dataset.theme
  if (applied === 'light' || applied === 'dark') return applied
  return resolveTheme(readStoredTheme(getStorage()), matchMedia('(prefers-color-scheme: dark)').matches)
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggle = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    saveTheme(getStorage(), next) // false when blocked: the choice just is not remembered
  }, [theme])

  return { theme, toggle }
}
