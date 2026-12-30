import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Cloudflareに乗り換え
  build: {
    outDir: 'dist/Top5-Recommended-MapoTofu',
    emptyOutDir: true,
  },
})
