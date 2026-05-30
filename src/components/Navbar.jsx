import { useState } from 'react'
import { User, Briefcase, Code, Zap, Mail, GraduationCap, Menu, X, Home, Award, FileText } from 'lucide-react'

const links = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: Code },
  { id: 'skills', label: 'Skills', icon: Zap },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'certifications', label: 'Certs', icon: Award },
  { id: 'activity', label: 'Posts', icon: FileText },
  { id: 'contact', label: 'Contact', icon: Mail },
]

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false)
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <a href="#home" className="logo">NM</a>
        <div className={`nav-links${open ? ' open' : ''}`}>
          {links.map(l => (
            <a key={l.id} href={`#${l.id}`} className={`nav-link${active === l.id ? ' active' : ''}`} onClick={() => setOpen(false)}>
              <l.icon size={15} />{l.label}
            </a>
          ))}
        </div>
        <button className="mobile-toggle" onClick={() => setOpen(!open)}>
          {open ? <X size={24}/> : <Menu size={24}/>}
        </button>
      </div>
    </nav>
  )
}
