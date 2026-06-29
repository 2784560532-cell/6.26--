import { useEffect } from 'react'

export default function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.12 },
    )
    const nodes = document.querySelectorAll('[data-reveal]')
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])
}
