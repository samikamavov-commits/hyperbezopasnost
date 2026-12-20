import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  // GitHub Pages публикует проект в подпапке: https://samikamavov-commits.github.io/hyperbezopasnost/
  // При переезде на собственный домен в корень замените на '/'.
  base: '/hyperbezopasnost/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  server: {
    // Разрешает временный публичный туннель Cloudflare (npm run dev + cloudflared tunnel --url ...)
    allowedHosts: ['.trycloudflare.com'],
  },
  preview: {
    allowedHosts: ['.trycloudflare.com'],
  },
})
