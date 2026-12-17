import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves a project site from https://<user>.github.io/<repo>/,
  // so every asset URL in the build must start with /<repo>/ (not just /).
  base: '/one-for-all/',
  test: {
    environment: 'node',
  },
})
