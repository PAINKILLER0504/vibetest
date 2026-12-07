import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function Header() {
  const navigate = useNavigate()
  const location = useLocation()

  const goTop = () => {
    if (location.pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' })
    else navigate('/')
  }

  const goSection = (id: string) => {
    const scroll = () =>
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 60)
    if (location.pathname === '/') scroll()
    else navigate('/', { state: { scrollTo: id } })
  }

  return (
    <header className="site-header">
      <Link to="/" className="logo" onClick={goTop}>
        <span className="logo-mark"><i /><i /><i /></span>
        <span className="logo-text">Vibe Coding 试验田</span>
      </Link>
      <nav className="nav">
        <button type="button" onClick={goTop}>主页</button>
        <button type="button" onClick={() => goSection('works')}>作品</button>
        <button type="button" onClick={() => goSection('tools')}>工具</button>
        <button type="button" onClick={() => goSection('contact')}>联系</button>
      </nav>
    </header>
  )
}
