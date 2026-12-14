import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// IMPORTANT: "base" must match your GitHub repository name.
export default defineConfig({
  base: '/rhane-portfolio/',
  plugins: [react(), tailwindcss()],
})
