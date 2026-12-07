import WorksGallery from './components/WorksGallery'
import { works } from './data/works'

export default function App() {
  return (
    <div className="site">
      <header className="hero">
        <h1>Vibe Coding 作品集</h1>
        <p>用 DeepSeek Harness + AI 打造的独立网页作品合集。</p>
      </header>

      <main>
        <section className="works" id="works">
          <h2>Vibe Coding 网页作品</h2>
          <WorksGallery works={works} />
        </section>
      </main>

      <footer className="footer">
        Powered by React + Vite · DeepSeek Harness
      </footer>
    </div>
  )
}
