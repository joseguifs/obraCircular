import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * Build da página de apresentação publicada no GitHub Pages
 * (https://joseguifs.github.io/obraCircular/). É uma página estática, sem a API:
 * `npm run build:pages` gera os arquivos em `dist-pages/`.
 */
export default defineConfig({
  root: 'pages',
  // O site de um repositório no GitHub Pages fica em /<nome-do-repositório>/.
  base: process.env.PAGES_BASE ?? '/obraCircular/',
  publicDir: '../public',
  plugins: [react()],
  build: {
    outDir: '../dist-pages',
    emptyOutDir: true,
  },
  server: {
    port: 5174,
  },
})
