import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  publicDir: 'assets',
  // Caminhos relativos permitem publicar em /hydroid/ ou em um domínio próprio.
  base: './',
})
