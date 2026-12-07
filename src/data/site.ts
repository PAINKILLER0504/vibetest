import type { Tool } from '../types'

export const SITE = {
  title: 'Vibe Coding 试验田',
  kicker: 'DeepSeek Harness × Vibe Coding',
  tagline: '用 AI 种出来的网页，一格一格长出来。',
  intro:
    '这里是 DeepSeek Harness 的 vibe coding 试验田：每一个作品都是一次独立的网页实验，种下去、长出来、被看见。',
  email: 'dengrui0504@163.com',
  github: 'https://github.com/PAINKILLER0504',
}

export const TOOLS: Tool[] = [
  { name: 'MotionSites', description: 'AI 建站提示词与设计模板库', href: 'https://motionsites.ai/', category: 'AI 建站' },
  { name: 'v0', description: '一句话生成 UI 界面', href: 'https://v0.dev/', category: 'AI 建站' },
  { name: 'Lovable', description: '一句话生成完整应用', href: 'https://lovable.dev/', category: 'AI 建站' },
  { name: 'Bolt', description: '浏览器里的 AI 全栈开发', href: 'https://bolt.new/', category: 'AI 建站' },
  { name: 'Awwwards', description: '全球顶级网页设计奖项', href: 'https://www.awwwards.com/', category: '设计灵感' },
  { name: 'Dribbble', description: '设计师作品社区', href: 'https://dribbble.com/', category: '设计灵感' },
  { name: 'One Page Love', description: '单页网站灵感库', href: 'https://onepagelove.com/', category: '设计灵感' },
  { name: 'Mobbin', description: '真实产品截图参考', href: 'https://mobbin.com/', category: '设计灵感' },
  { name: 'Unsplash', description: '免费高清摄影图库', href: 'https://unsplash.com/', category: '视觉素材' },
  { name: 'Pexels', description: '免费图库与视频', href: 'https://www.pexels.com/', category: '视觉素材' },
  { name: 'Wikimedia Commons', description: '可商用公有领域素材', href: 'https://commons.wikimedia.org/', category: '视觉素材' },
  { name: 'Tailwind CSS', description: '原子化 CSS 框架', href: 'https://tailwindcss.com/', category: '开发 · 动效' },
  { name: 'Framer Motion', description: 'React 动效库', href: 'https://www.framer.com/motion/', category: '开发 · 动效' },
  { name: 'Three.js', description: '浏览器 3D / WebGL', href: 'https://threejs.org/', category: '开发 · 动效' },
  { name: 'Vite', description: '极速前端构建工具', href: 'https://vite.dev/', category: '开发 · 动效' },
  { name: 'GitHub Pages', description: '免费静态托管', href: 'https://pages.github.com/', category: '部署' },
  { name: 'Vercel', description: '前端部署平台', href: 'https://vercel.com/', category: '部署' },
  { name: 'Netlify', description: '静态站点部署', href: 'https://www.netlify.com/', category: '部署' },
]
