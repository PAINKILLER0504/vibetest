import { TOOLS } from '../data/site'

export default function ToolsGrid() {
  const categories = Array.from(new Set(TOOLS.map((t) => t.category)))
  return (
    <div className="tools">
      {categories.map((cat) => (
        <div key={cat} className="tools-group">
          <h3 className="tools-cat">{cat}</h3>
          <div className="tools-grid">
            {TOOLS.filter((t) => t.category === cat).map((t) => (
              <a key={t.name} className="tool-card" href={t.href} target="_blank" rel="noreferrer">
                <span className="tool-name">{t.name}</span>
                <span className="tool-desc">{t.description}</span>
                <span className="tool-arrow" aria-hidden>↗</span>
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
