import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import WorksGallery from '../components/WorksGallery'
import ToolsGrid from '../components/ToolsGrid'
import { works } from '../data/works'
import { SITE } from '../data/site'

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Home() {
  const location = useLocation()

  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo
    if (target) setTimeout(() => scrollTo(target), 60)
  }, [location])

  return (
    <main className="home">
      <section className="hero" id="top">
        <div className="hero-blob" aria-hidden="true" />
        <p className="hero-kicker">{SITE.kicker}</p>
        <h1 className="hero-title">
          <span className="hero-title-en">Vibe <em>Coding</em></span>
          <span className="hero-title-zh">试验田</span>
        </h1>
        <p className="hero-tagline">{SITE.tagline}</p>
        <p className="hero-intro">{SITE.intro}</p>
        <div className="hero-actions">
          <button type="button" className="btn btn-primary" onClick={() => scrollTo('works')}>看作品</button>
          <button type="button" className="btn" onClick={() => scrollTo('tools')}>找工具</button>
          <button type="button" className="btn" onClick={() => scrollTo('contact')}>联系我</button>
        </div>
      </section>

      <section className="section" id="works">
        <div className="section-head">
          <h2>作品</h2>
          <p>每一格都是一次 vibe coding 实验，点击进入详情。</p>
        </div>
        <WorksGallery works={works} />
      </section>

      <section className="section" id="tools">
        <div className="section-head">
          <h2>常用工具站</h2>
          <p>做网页时顺手用的工具，外链直达。</p>
        </div>
        <ToolsGrid />
      </section>

      <section className="section" id="contact">
        <div className="section-head">
          <h2>联系我</h2>
          <p>合作、交流、反馈，欢迎来信。</p>
        </div>
        <a className="contact-email" href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </section>
    </main>
  )
}
