import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 项目页（PAINKILLER0504/vibetest）：base 需为 '/<repo>/'
export default defineConfig({
  base: '/vibetest/',
  plugins: [react()],
})
