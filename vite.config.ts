import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './',
  // the portfolio, and the Bootler guide at /bootler/
  build: { rollupOptions: { input: ['index.html', 'bootler/index.html'] } },
  plugins: [react(), tailwindcss()],
})
