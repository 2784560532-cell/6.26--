import { ArrowDownRight, MessageCircle } from 'lucide-react'
import { siteData } from '../data/siteData'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__media" aria-hidden="true">
        <video autoPlay muted loop playsInline poster="/images/hero-poster.svg">
          <source src={siteData.hero.videoUrl} type="video/mp4" />
        </video>
        <div className="hero__fallback"><span /><span /><span /></div>
        <div className="hero__veil" />
      </div>
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__content shell">
        <div className="hero__eyebrow">{siteData.hero.eyebrow}</div>
        <h1>{siteData.hero.title.map((line) => <span key={line}>{line}</span>)}</h1>
        <div className="hero__bottom">
          <div className="hero__note"><span>© 2026</span>{siteData.hero.note}</div>
          <a className="hero__scroll" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={18} /></a>
        </div>
      </div>
      <a className="contact-orb" href="#contact" aria-label="联系小脑府"><MessageCircle size={24} /><span>LET'S<br />TALK</span></a>
    </section>
  )
}
