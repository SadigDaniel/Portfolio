import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative paths work both at localhost:5173 and under /Portfolio/ on Pages.
  base: './',
  build: {
    rolldownOptions: {
      input: ['index.html', 'experience.html', 'papers/cear/index.html'],
    },
  },
})
