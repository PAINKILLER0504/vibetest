import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 相对 base：GitHub Pages 项目页（任意仓库名）与本地 file:// 预览都可用。
export default defineConfig({
  base: './',
  plugins: [react()],
})
