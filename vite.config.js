import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Polices visibles dès l'arrivée : sous-ensemble latin des trois familles du
// héros, Newsreader en romain et en italique (« Thévenet »).
const HERO_FONTS = [
  /newsreader-latin-(normal|italic)-/,
  /jetbrains-mono-latin-wght-normal-/,
  /geist-latin-wght-normal-/,
]

// Précharge les polices du héros depuis index.html. Importées via le CSS, elles
// ne sont découvertes qu'une fois React rendu et le texte mis en page : à la
// première visite elles arrivaient en pleine animation d'intro, et la bascule
// de police décalait les lettres en mouvement. Les noms étant hachés au build,
// on les lit dans le bundle plutôt que de les écrire en dur.
function preloadHeroFonts() {
  return {
    name: 'preload-hero-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, { bundle }) {
        return Object.keys(bundle ?? {})
          .filter((file) => HERO_FONTS.some((pattern) => pattern.test(file)))
          .map((file) => ({
            tag: 'link',
            attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${file}`, crossorigin: '' },
            injectTo: 'head',
          }))
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadHeroFonts()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 5175,
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'three', test: /node_modules[\\/]three[\\/]/ },
            { name: 'motion', test: /node_modules[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/ },
            { name: 'vendor', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
          ],
        },
      },
    },
  },
})
