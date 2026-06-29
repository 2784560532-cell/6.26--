import { useEffect, useState } from 'react'
import Logo from './Logo'

export default function Nav({ light = false }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [['关于我们', 'about'], ['精选作品', 'projects'], ['专业能力', 'services'], ['联系合作', 'contact']]
  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${light ? 'nav--light' : ''}`}>
      <div className="nav__inner shell">
        <Logo light={light && !scrolled} />
        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="主导航">
          {links.map(([label, id]) => <a key={id} href={`/#${id}`} onClick={() => setOpen(false)}>{label}<sup>↗</sup></a>)}
        </nav>
        <div className="nav__meta"><span className="live-dot" />AVAILABLE FOR PROJECTS</div>
        <button className="nav__toggle" onClick={() => setOpen(!open)} aria-label="切换导航">{open ? 'CLOSE' : 'MENU'}</button>
      </div>
    </header>
  )
}
