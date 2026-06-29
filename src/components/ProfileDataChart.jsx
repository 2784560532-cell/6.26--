import { useEffect, useRef, useState } from 'react'

const bars = ['100%', '68%', '42%']

export default function ProfileDataChart({ stats }) {
  const chartRef = useRef(null)
  const [active, setActive] = useState(false)
  const targets = stats.map((stat) => Number.parseFloat(stat.value))
  const [values, setValues] = useState(() => targets.map(() => 0))
  const [years, ...metrics] = stats

  useEffect(() => {
    const node = chartRef.current
    if (!node) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setActive(true)
        observer.disconnect()
      }
    }, { threshold: 0.35 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!active) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValues(targets)
      return undefined
    }

    const duration = 1800
    const start = performance.now()
    let frame
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValues(targets.map((target) => target * eased))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active])

  const displayValue = (index) => {
    const target = targets[index]
    const current = Math.min(values[index], target)
    if (String(stats[index].value).includes('.')) return current.toFixed(1)
    const rounded = Math.round(current)
    return stats[index].value.startsWith('0') ? String(rounded).padStart(2, '0') : String(rounded)
  }

  return (
    <figure ref={chartRef} className={`profile__portrait profile__chart ${active ? 'is-chart-active' : ''}`} aria-label="团队核心数据图表">
      <div className="data-chart">
        <header className="data-chart__header">
          <span>XNF / STUDIO INDEX</span>
          <span>DATA · 2026</span>
        </header>

        <div className="data-chart__radial">
          <svg viewBox="0 0 320 320" aria-hidden="true">
            <circle className="data-chart__orbit data-chart__orbit--outer" cx="160" cy="160" r="136" />
            <circle className="data-chart__orbit" cx="160" cy="160" r="104" />
            <circle className="data-chart__track" cx="160" cy="160" r="76" />
            <circle className="data-chart__progress" cx="160" cy="160" r="76" pathLength="100" />
            <path className="data-chart__axis" d="M160 8V312M8 160H312" />
            <circle className="data-chart__point" cx="256" cy="64" r="6" />
            <circle className="data-chart__point data-chart__point--lime" cx="66" cy="254" r="8" />
          </svg>
          <div className="data-chart__center">
            <small>EXPERIENCE</small>
            <strong>{displayValue(0)}</strong>
            <span>{years.unit} / 专业深耕</span>
          </div>
        </div>

        <div className="data-chart__metrics">
          {metrics.map((metric, index) => (
            <div className="chart-metric" key={metric.label}>
              <div className="chart-metric__meta">
                <span>0{index + 1} / {metric.label}</span>
                <strong>{displayValue(index + 1)}<em>{metric.unit}</em></strong>
              </div>
              <div className="chart-metric__track"><i style={{ width: bars[index] }} /></div>
            </div>
          ))}
        </div>

        <div className="data-chart__timeline"><span>2013</span><i /><span>2026</span></div>
      </div>
      <figcaption><span>TEAM DATA VISUALIZATION</span><span>LIVE PROFILE / 01</span></figcaption>
    </figure>
  )
}
