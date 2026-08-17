import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
  preview: {
    port: 4173,
    // Render (and other PaaS) inject their own host + PORT env var.
    allowedHosts: true,
  },
})
