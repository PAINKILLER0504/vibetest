export interface Work {
  /** 对应 public/demos/<slug>/ 目录名 */
  slug: string
  title: string
  category: string
  description: string
  /** 封面图路径（相对 public/），可选 */
  cover?: string
  tags: string[]
}

export interface Tool {
  name: string
  description: string
  href: string
  category: string
}
