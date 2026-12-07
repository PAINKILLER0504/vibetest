import { Link, useParams } from 'react-router-dom'
import { works } from '../data/works'

const base = import.meta.env.BASE_URL

export default function WorkDetail() {
  const { slug } = useParams()
  const work = works.find((w) => w.slug === slug)

  if (!work) {
    return (
      <main className="work-detail">
        <p>作品不存在。</p>
        <Link to="/" className="back">← 返回作品集</Link>
      </main>
    )
  }

  const src = `${base}demos/${work.slug}/index.html`

  return (
    <main className="work-detail">
      <Link to="/" className="back">← 返回作品集</Link>
      <div className="detail-head">
        <h1>{work.title}</h1>
        <p className="detail-cat">{work.category}</p>
        <p className="detail-desc">{work.description}</p>
        <div className="detail-tags">
          {work.tags.map((t) => <span key={t} className="tag">{t}</span>)}
        </div>
        <a className="open-external" href={src} target="_blank" rel="noreferrer">↗ 新窗口打开</a>
      </div>
      <div className="detail-frame-wrap">
        <iframe
          className="detail-frame"
          src={src}
          title={work.title}
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </main>
  )
}
