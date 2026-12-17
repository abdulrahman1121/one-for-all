import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Self-hosted Open Sans: only the Latin subset, only the two weights we use.
import '@fontsource/open-sans/latin-400.css'
import '@fontsource/open-sans/latin-600.css'
// Headings: Plus Jakarta Sans 700 (section titles, tiles, brand) and 800 (hero headline).
import '@fontsource/plus-jakarta-sans/latin-700.css'
import '@fontsource/plus-jakarta-sans/latin-800.css'
import './styles/tokens.css'
import './styles/global.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
