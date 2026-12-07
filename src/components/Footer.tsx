import { SITE } from '../data/site'

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} {SITE.title} · 用 AI 种的网页试验田</p>
      <a href={SITE.github} target="_blank" rel="noreferrer">GitHub ↗</a>
    </footer>
  )
}
