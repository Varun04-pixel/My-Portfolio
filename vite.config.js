import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
    tailwindcss(),],
    server: {
      allowedHosts: ['6df6-106-192-255-156.ngrok-free.app']
    }
})
