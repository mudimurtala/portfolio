import Nav from './components/Nav'
import Hero from './components/Hero'
import Story from './components/Story'
import ShopPilot from './components/ShopPilot'
import Work from './components/Work'
import Skills from './components/Skills'
import Vision from './components/Vision'
import Contact from './components/Contact'
import BackToTop from './components/BackToTop'

export default function App() {
  return (
    <div className="grain">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Story />
        <ShopPilot />
        <Work />
        <Skills />
        <Vision />
        <Contact />
      </main>
      <BackToTop />
    </div>
  )
}
