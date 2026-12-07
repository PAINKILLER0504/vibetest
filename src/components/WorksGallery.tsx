import { useState } from 'react'
import type { Work } from '../types'
import DemoModal from './DemoModal'

export default function WorksGallery({ works }: { works: Work[] }) {
  const [active, setActive] = useState<Work | null>(null)

  if (works.length === 0) {
    return (
      <div className="works-empty">
        <p>作品模块留空 —— 后续每个网页做好后会嵌入到这里。</p>
      </div>
    )
  }

  return (
    <>
      <div className="works-grid">
        {works.map((w) => (
          <button
            key={w.slug}
            type="button"
            className="work-card"
            onClick={() => setActive(w)}
          >
            {w.cover ? (
              <img className="work-cover" src={w.cover} alt={w.title} />
            ) : (
              <div className="work-cover-fallback" />
            )}
            <span className="work-title">{w.title}</span>
            <span className="work-category">{w.category}</span>
          </button>
        ))}
      </div>
      {active && <DemoModal work={active} onClose={() => setActive(null)} />}
    </>
  )
}
