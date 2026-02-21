import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // Asegura el ruteo relativo para hosts estáticos como GitHub Pages
  server: {
    proxy: {
      '/api/linkedin': {
        target: 'https://fresh-linkedin-scraper-api.p.rapidapi.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/linkedin/, '/api/v1/user/profile'),
      },
    },
  },
})
