# Vibe Coding 作品集

用 DeepSeek Harness + AI 打造的独立炫酷网页作品合集，部署在 GitHub Pages。

## 结构

- `src/` —— 主站（React + Vite + TypeScript），简洁单页
- `src/components/WorksGallery.tsx` —— 「Vibe Coding 网页作品」模块（当前留空）
- `src/data/works.ts` —— 作品注册表：每做好一个 demo 在这里登记一条
- `public/demos/<slug>/` —— 每个 demo 一个自包含目录（index.html + 资源），用 iframe 嵌入

## 本地开发

```bash
pnpm install
pnpm dev       # http://localhost:5173
pnpm build     # 产物在 dist/
pnpm preview   # 预览构建产物
```

## 添加一个作品

1. 把 demo 的自包含文件放进 `public/demos/<slug>/`；
2. 在 `src/data/works.ts` 登记一条 `{ slug, title, category, description, tags }`；
3. 主站「作品模块」会自动展示。
