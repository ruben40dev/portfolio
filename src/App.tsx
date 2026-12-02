import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { AboutEducationSection } from './components/AboutEducationSection'
import { TechStackSection } from './components/TechStackSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ContactFooter } from './components/ContactFooter'

const SECTION_IDS = ['sobre-mi', 'stack', 'proyectos', 'contacto'] as const

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('')

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    const scrollTopNow = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0
    }
    scrollTopNow()

    const handleBeforeUnload = () => {
      window.scrollTo(0, 0)
    }
    const handlePageShow = () => {
      scrollTopNow()
    }
    window.addEventListener('beforeunload', handleBeforeUnload)
    window.addEventListener('pageshow', handlePageShow)
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
      window.removeEventListener('pageshow', handlePageShow)
    }
  }, [])

  useEffect(() => {
    const updateActive = () => {
      const headerH =
        document.querySelector('header')?.getBoundingClientRect().height ?? 73
      const probeY = window.scrollY + headerH + window.innerHeight * 0.35

      let current = ''
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top + window.scrollY
        if (probeY >= top) {
          current = id
        }
      }
      setActiveSection(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [])

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 26,
    restDelta: 0.001,
  })

  const scrollTo = (id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    const headerHeight =
      document.querySelector('header')?.getBoundingClientRect().height ?? 73
    const targetTop = Math.max(
      0,
      Math.round(target.getBoundingClientRect().top + window.scrollY - headerHeight)
    )
    window.scrollTo({ top: targetTop, behavior: 'smooth' })
  }

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[linear-gradient(180deg,#08090F_0%,#0B0D16_28%,#090B12_56%,#0C0E18_82%,#07080D_100%)] text-[#F4F4F6] selection:bg-indigo-500 selection:text-white">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="bg-grid-pattern absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_85%_75%_at_50%_20%,black_15%,transparent_80%)]" />
        <div className="absolute -left-24 top-[6%] h-[520px] w-[520px] rounded-full bg-indigo-600/14 blur-[175px]" />
        <div className="absolute -right-24 top-[42%] h-[460px] w-[460px] rounded-full bg-amber-500/9 blur-[170px]" />
        <div className="absolute bottom-[-8%] left-1/3 h-[480px] w-[480px] rounded-full bg-indigo-500/12 blur-[180px]" />
      </div>

      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-indigo-500 via-amber-400 to-emerald-400"
      />

      <div className="relative z-10">
        <Navbar activeSection={activeSection} onScrollTo={scrollTo} />
        <main>
          <HeroSection onScrollTo={scrollTo} />
          <AboutEducationSection />
          <TechStackSection />
          <ProjectsSection />
        </main>
        <ContactFooter />
      </div>
    </div>
  )
}
