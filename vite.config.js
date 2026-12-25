import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    // Also run on older phones.
    target: ['es2020', 'chrome87', 'safari14'],
    rollupOptions: {
      input: {
        home: 'index.html',
        sketchflow: 'sketchflow.html',
        arrowmio: 'arrowmio.html',
        flipbook: 'flipbook.html',
        expiryguard: 'expiryguard.html',
        zeropoint: 'zeropoint.html',
        drivinggame: 'driving-game.html',
        wishlist: 'wishlist.html',
      },
    },
  },
})
