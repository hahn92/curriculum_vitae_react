import { defineConfig } from 'vitest/config'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Añade Google Analytics al build si GA_ID está definido. Solo lo define el flujo que publica
 * la web, así ni el desarrollo ni los builds locales cuentan como visitas.
 */
const googleAnalytics = (id: string | undefined): Plugin => ({
  name: 'google-analytics',
  apply: 'build',
  transformIndexHtml: () =>
    id
      ? [
          {
            tag: 'script',
            attrs: { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${id}` },
            injectTo: 'head',
          },
          {
            tag: 'script',
            children: `window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${id}');`,
            injectTo: 'head',
          },
        ]
      : [],
})

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), googleAnalytics(process.env.GA_ID)],
  base: './',
  test: {
    globals: true,
    environment: 'happy-dom',
    setupFiles: './src/test/setup.ts',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
    },
  },
})
