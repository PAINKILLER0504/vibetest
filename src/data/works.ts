import type { Work } from '../types'

// 「Vibe Coding 网页作品」注册表：后续每做好一个 demo，在这里登记一条。
// slug 对应 public/demos/<slug>/ 目录。
export const works: Work[] = [
  {
    slug: 'mondrian',
    title: 'Mondrian 生成器',
    category: 'Generative Art',
    description: '蒙德里安风格生成式构图，点击或按空格可无限重排',
    cover: 'demos/mondrian/cover.png',
    tags: ['Mondrian', 'De Stijl', 'generative'],
  },
]
