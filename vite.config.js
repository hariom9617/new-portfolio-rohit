import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['imprecatory-grady-biophysically.ngrok-free.dev'],
  },
})
