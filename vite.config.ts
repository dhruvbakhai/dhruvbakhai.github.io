import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // Relative paths, so the built site works on any address or subfolder.
  base: './',
  // The 3D library is large. It loads after the text, in its own file.
  build: { chunkSizeWarningLimit: 1200 },
})
