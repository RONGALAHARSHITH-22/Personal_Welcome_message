import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Only scan the main page to avoid picking up extra HTML in src/
  optimizeDeps: {
    entries: ['index.html']
  }
})
