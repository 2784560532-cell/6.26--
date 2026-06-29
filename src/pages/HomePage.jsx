import Nav from '../components/Nav'
import Hero from '../components/Hero'
import Profile from '../components/Profile'
import Projects from '../components/Projects'
import Capabilities from '../components/Capabilities'
import Footer from '../components/Footer'
import useReveal from '../hooks/useReveal'

export default function HomePage() {
  useReveal()
  return <><Nav /><main><Hero /><Profile /><Projects /><Capabilities /></main><Footer /></>
}
