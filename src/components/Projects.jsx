import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects } from '../data/siteData'

export default function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="shell">
        <div className="section-kicker" data-reveal><span>SELECTED WORK / 02</span><span>2022—2026</span></div>
        <div className="projects__heading" data-reveal><h2>不是装饰，<br />是有效的视觉系统。</h2><p>我们从真实业务目标出发，把策略、审美与落地细节收进同一套系统里。</p></div>
        <div className="projects__grid">
          {projects.map((project) => (
            <Link className="project-card" to={`/project/${project.slug}`} key={project.slug} data-reveal style={{ '--accent': project.accent }}>
              <div className="project-card__media"><img src={project.image} alt={`${project.title}项目主视觉`} /><div className="project-card__action"><ArrowUpRight /></div></div>
              <div className="project-card__meta"><span>{project.index} / {project.subtitle}</span><span>{project.tags.join(' · ')}</span></div>
              <h3>{project.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
