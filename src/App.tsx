import { Route, Routes } from 'react-router'
import Header from './components/Header'
import HomePage from './components/HomePage'
import NotFound from './components/NotFound'
import SiteCardRoute from './components/SiteCardRoute'
import type { Theme } from './theme/themeStorage'
import { useTheme } from './theme/useTheme'

interface RoutesProps {
  theme: Theme
  onToggleTheme: () => void
}

// Only the route table, with the theme passed in, so tests can render it without a browser.
export function AppRoutes({ theme, onToggleTheme }: RoutesProps) {
  return (
    <Routes>
      <Route path="/" element={<HomePage theme={theme} onToggleTheme={onToggleTheme} />}>
        <Route path="s/:id" element={<SiteCardRoute />} />
      </Route>
      {/* Any other path, such as /hello, gets the 404 page. */}
      <Route
        path="*"
        element={
          <>
            <Header categories={[]} theme={theme} onToggleTheme={onToggleTheme} />
            <NotFound />
          </>
        }
      />
    </Routes>
  )
}

export default function App() {
  const { theme, toggle } = useTheme()
  return <AppRoutes theme={theme} onToggleTheme={toggle} />
}
