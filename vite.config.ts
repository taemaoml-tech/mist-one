import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For GitHub Pages project sites, set BASE_PATH=/<repo-name>/ in the build environment.
// For a custom domain (e.g. mist.one) or user site, use '/'.
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || '/',
  server: { port: 5174 },
})
