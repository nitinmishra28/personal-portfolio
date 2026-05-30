import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FolderGit2, Download, Users, Gauge, Activity, Award } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-banner">
        <img src="/images/banner.png" alt="Banner" />
      </div>
      <div className="hero-content">
        <motion.div className="hero-text"
          initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <div className="hero-badge">
            <span className="dot" />
            Available for opportunities
          </div>
          <h1 className="hero-name">
            Hi, I'm <span>Nitin Mishra</span>
          </h1>
          <div className="hero-title">
            <TypeAnimation
              sequence={['Full Stack Developer', 2000, 'Backend Architect', 2000, 'SaaS Builder', 2000, 'Cloud Engineer', 2000]}
              wrapper="span" speed={50} repeat={Infinity}
            />
          </div>
          <p className="hero-desc">
            Full Stack Developer with ~2 years of experience designing and delivering enterprise-grade SaaS platforms using React.js, Python FastAPI, Node.js, MySQL, and Redis. Serving <strong>1,300+ daily active users</strong>.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary"><FolderGit2 size={18}/>View Projects</a>
            <a href="/Nitin_Mishra_Resume.pdf" download="Nitin_Mishra_Resume.pdf" className="btn btn-outline"><Download size={18}/>Download Resume</a>
          </div>
          <div className="hero-stats">
            <div className="stat-card">
              <Users size={22} className="stat-icon" />
              <div><div className="stat-value">1,300+</div><div className="stat-label">Daily Active Users</div></div>
            </div>
            <div className="stat-card">
              <Gauge size={22} className="stat-icon" />
              <div><div className="stat-value">40%</div><div className="stat-label">API Speed Boost</div></div>
            </div>
            <div className="stat-card">
              <Activity size={22} className="stat-icon" />
              <div><div className="stat-value">99.9%</div><div className="stat-label">Uptime</div></div>
            </div>
          </div>
        </motion.div>
        <motion.div className="hero-image"
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }}>
          <div className="profile-wrapper">
            <div className="profile-ring">
              <img src="/images/profile.jpg" alt="Nitin Mishra" className="profile-img" />
            </div>
            <div className="experience-badge">
              <Award size={20} /> ~2 Years Experience
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
