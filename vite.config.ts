import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    reportCompressedSize: false,
    modulePreload: { polyfill: false },
    rollupOptions: {
      output: {
        assetFileNames: 'a/[hash][extname]',
        chunkFileNames: 'a/[hash].js',
        entryFileNames: 'a/[hash].js',
      },
    },
  },
})
