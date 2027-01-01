import { createHash } from 'node:crypto'
import { globSync, readFileSync } from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Fingerprint of every picture, so its address changes when the picture does and browsers don't show old copies.
const publicDir = path.resolve(import.meta.dirname, 'public')
const imageVersions = Object.fromEntries(
  globSync('img/**/*.{webp,png}', { cwd: publicDir }).sort().map((file) => [
    file.split(path.sep).join('/'),
    createHash('sha256').update(readFileSync(path.join(publicDir, file))).digest('hex').slice(0, 8),
  ]),
)

export default defineConfig({
  // Served from https://nurlabs.github.io/spendor-site/. Build with BASE_PATH=/ for a custom domain.
  base: process.env.BASE_PATH ?? '/spendor-site/',
  define: { __IMAGE_VERSIONS__: JSON.stringify(imageVersions), __BUILD_YEAR__: new Date().getFullYear() },
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, './src') } },
})
