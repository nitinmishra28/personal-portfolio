import { useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X, ArrowUpRight, Command } from 'lucide-react'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'systems', label: 'Systems' },
  { id: 'writing', label: 'Writing' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ active, onOpenCommandPalette }) {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <a href="#home" className="logo">
          NM<span className="logo-dot">.</span>
        </a>

        <div className={`nav-links${open ? ' open' : ''}`}>
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`nav-link${active === l.id ? ' active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            className="nav-mobile-cmd"
            onClick={() => {
              setOpen(false)
              onOpenCommandPalette?.()
            }}
          >
            <Command size={14} /> Open Command Palette (⌘K)
          </button>
        </div>

        <div className="nav-actions">
          <span className="nav-telemetry-pill" aria-label="System status online">
            <span className="nav-telemetry-dot" />
            99.9% SYS ONLINE
          </span>
          <button
            type="button"
            className="nav-cmd-badge"
            onClick={onOpenCommandPalette}
            aria-label="Open Command Palette (Cmd+K)"
            title="Open Command Palette (Cmd+K / Ctrl+K)"
          >
            <Command size={12} /> K
          </button>
          <a
            href="/Nitin_Mishra_Resume.pdf"
            download="Nitin_Mishra_Resume.pdf"
            className="btn-ink-pill"
          >
            Resume <ArrowUpRight size={14} />
          </a>
          <button
            className="mobile-toggle"
            aria-label="Toggle navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <motion.div className="nav-progress-bar" style={{ scaleX }} />
    </nav>
  )
}
