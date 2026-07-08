import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  // Base path for GitHub Pages deployment (change to your repo name)
  base: '/flappy-kiro/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
    },
  },
  build: {
    outDir: 'dist',
    // Disable source maps in production (security best practice)
    sourcemap: false,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        // Separate vendor chunk for better caching
        manualChunks: {
          react: ['react', 'react-dom'],
        },
      },
    },
  },
})
