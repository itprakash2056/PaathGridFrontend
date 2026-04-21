import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://localhost:44318',
        changeOrigin: true,
        secure: false,    // ← allows self-signed SSL certificate
      }
    }
  }
})