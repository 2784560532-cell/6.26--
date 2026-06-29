import { ArrowUpRight, Send } from 'lucide-react'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__orb footer__orb--one" /><div className="footer__orb footer__orb--two" />
      <div className="footer__inner shell">
        <div className="footer__top"><span>HAVE A PROJECT IN MIND?</span><span>SHENZHEN · CHINA / GMT+8</span></div>
        <div className="footer__main">
          <p>让好想法，<br />获得一个好看的开始。</p>
          <a href="#message" className="footer__cta"><span>开始聊聊</span><ArrowUpRight /></a>
        </div>
        <div className="footer__links">
          <div><span>BUSINESS</span><a href="#contact">caixin410628210 <ArrowUpRight /></a></div>
          <div><span>SOCIAL</span><a href="#contact">ZCOOL <ArrowUpRight /></a><a href="#contact">BEHANCE <ArrowUpRight /></a><a href="#contact">DRIBBBLE <ArrowUpRight /></a></div>
          <form onSubmit={(event) => event.preventDefault()}><label htmlFor="message">LEAVE A MESSAGE</label><div><input id="message" placeholder="简单说说你的项目..." /><button aria-label="发送留言"><Send size={18} /></button></div></form>
        </div>
        <div className="footer__bottom"><Logo light /><span>© 2026 XIAO NAO FU DESIGN STUDIO</span><a href="#top">BACK TO TOP ↑</a></div>
      </div>
    </footer>
  )
}
