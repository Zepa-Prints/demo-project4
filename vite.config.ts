import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Pre-bundle every dependency on the first start, so Vite never has to re-optimise
  // mid-session (that is what causes "Failed to fetch dynamically imported module").
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'framer-motion', 'lenis', 'lucide-react', 'vite-react-ssg'],
  },
  ssgOptions: {
    formatting: 'none',
    dirStyle: 'nested',
  },
} as any)
