import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'url'

// Tests des composants. Clé factice : l'anti-robot de Google est simulé, aucun fichier .env n'est lu.
export default defineConfig({
  plugins: [react()],
  define: { __RECAPTCHA_SITE_KEY__: JSON.stringify('cle-de-test') },
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: { environment: 'jsdom', setupFiles: './tests/setup.js', css: false },
})
