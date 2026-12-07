import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 项目页（<user>/<repo>）：base 需为 '/<repo>/'
// TODO: 建好 GitHub 仓库后，把 '/web-gallery/' 改成实际的仓库名路径。
export default defineConfig({
  base: '/web-gallery/',
  plugins: [react()],
})
