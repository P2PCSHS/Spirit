import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react()],
  server: {
    // During local development, forward /api/* to the Flask server so the
    // browser sees a single origin and CORS never gets in the way.
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
})
