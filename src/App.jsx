import { useState, useEffect, useRef, useCallback } from 'react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import VelocityMarquee from './components/VelocityMarquee'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Activity from './components/Activity'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ChatBubble from './components/ChatBubble'
import CommandPalette from './components/CommandPalette'
import LaunchIntro from './components/LaunchIntro'
import PrecisionCursor from './components/PrecisionCursor'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [cmdOpen, setCmdOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const lenisRef = useRef(null)

  // Initialize Lenis inertia scrolling synced with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReducedMotion) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const updateLenis = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Scroll spy for active nav indicator
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'work', 'projects', 'systems', 'writing', 'contact']
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 140 && rect.bottom > 140) {
            setActiveSection(id)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavigate = useCallback((selector) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(selector, { offset: -68 })
    } else {
      document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <LaunchIntro />
      <PrecisionCursor />
      <Navbar
        active={activeSection}
        onOpenCommandPalette={() => setCmdOpen(true)}
      />
      <main>
        <Hero onOpenChat={() => setChatOpen(true)} />
        <VelocityMarquee />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Certifications />
        <Activity />
        <Contact />
      </main>
      <Footer />
      <ChatBubble isOpen={chatOpen} onToggle={setChatOpen} />
      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onNavigate={handleNavigate}
      />
    </MotionConfig>
  )
}
