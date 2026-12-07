import { Link } from 'react-router-dom'
import type { Work } from '../types'

const base = import.meta.env.BASE_URL

export default function WorksGallery({ works }: { works: Work[] }) {
  if (works.length === 0) {
    return (
      <div className="works-empty">
        <p>还没种下第一格 —— 作品会陆续长出来。</p>
      </div>
    )
  }

  return (
    <div className="works-grid">
      {works.map((w) => (
        <Link key={w.slug} to={`/works/${w.slug}`} className="work-card">
          {w.cover ? (
            <img className="work-cover" src={`${base}${w.cover}`} alt={w.title} loading="lazy" />
          ) : (
            <div className="work-cover-fallback" />
          )}
          <span className="work-title">{w.title}</span>
          <span className="work-category">{w.category}</span>
        </Link>
      ))}
    </div>
  )
}
