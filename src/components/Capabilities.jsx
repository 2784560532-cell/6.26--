import { Box, Orbit, PanelsTopLeft, Scan } from 'lucide-react'
import { capabilities } from '../data/siteData'

const icons = { Box, Orbit, PanelsTopLeft, Scan }

export default function Capabilities() {
  return (
    <section className="section capabilities" id="services">
      <div className="shell">
        <div className="section-kicker" data-reveal><span>CAPABILITIES / 03</span><span>WHAT WE DO</span></div>
        <div className="capabilities__intro" data-reveal><h2>四种能力，<br />一套完整答案。</h2><p>从一个想法，到一套真正能被看见、使用和记住的商业视觉资产。</p></div>
        <div className="capabilities__grid">
          {capabilities.map((item) => {
            const Icon = icons[item.icon]
            return <article className="capability-card" key={item.no} data-reveal><div className="capability-card__top"><span>{item.no}</span><Icon strokeWidth={1.25} /></div><div><small>{item.en}</small><h3>{item.title}</h3><p>{item.text}</p></div></article>
          })}
        </div>
        <div className="tool-line" data-reveal><span>OUR TOOLBOX</span><div>FIGMA · PHOTOSHOP · ILLUSTRATOR · BLENDER · C4D · AFTER EFFECTS · AI</div></div>
      </div>
    </section>
  )
}
