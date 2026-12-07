import type { Work } from '../types'

export default function DemoModal({
  work,
  onClose,
}: {
  work: Work
  onClose: () => void
}) {
  const src = `${import.meta.env.BASE_URL}demos/${work.slug}/index.html`

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>{work.title}</h3>
          <button type="button" className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>
        <iframe
          className="modal-frame"
          src={src}
          title={work.title}
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </div>
  )
}
