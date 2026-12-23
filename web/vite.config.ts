import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// In development, calls to /api are passed to the Spring Boot API.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:8080',
    },
  },
})
