import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  ssr: {
    // Bundled into the pre-render build rather than loaded from node_modules,
    // since Node can't resolve react-router-dom/server on its own.
    noExternal: ['react-router-dom'],
  },
})
