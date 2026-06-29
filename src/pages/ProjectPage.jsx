import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import { projects } from '../data/siteData'
import useReveal from '../hooks/useReveal'

export default function ProjectPage() {
  useReveal()
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug) || projects[0]
  return <><Nav /><main className="project-page">
    <section className="project-hero shell">
      <Link to="/" className="back-link"><ArrowLeft size={16} /> BACK TO WORK</Link>
      <div className="project-hero__meta"><span>{project.index} / SELECTED PROJECT</span><span>2026</span></div>
      <h1>{project.title}</h1>
      <div className="project-hero__intro"><p>{project.intro}</p><div>{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
    </section>
    <div className="project-cover shell" style={{ '--accent': project.accent }}><img src={project.image} alt={project.title} /></div>
    <section className="project-story shell" data-reveal><div><span>PROJECT OVERVIEW</span><h2>从角色概念，<br />到完整视觉表达。</h2></div><div><p>{project.intro}</p><p>当前已接入项目主视觉。后续可继续补充角色设定、设计推导、三视图、动作延展、界面规范与商业落地场景，形成更完整的案例叙事。</p><a href="/#contact">咨询类似项目 <ArrowUpRight size={18} /></a></div></section>
  </main><Footer /></>
}
