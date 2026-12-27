import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative URLs, so the build also works under github.io/<repo>/
  base: './',
  plugins: [react()],
})
