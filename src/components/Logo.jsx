export default function Logo({ light = false }) {
  return (
    <a className={`logo ${light ? 'logo--light' : ''}`} href="/#top" aria-label="小脑府设计团队首页">
      <span className="logo__mark">小脑府</span>
      <span className="logo__type">DESIGN<br />STUDIO</span>
    </a>
  )
}
