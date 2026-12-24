import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Users, Gauge, Rocket, Shield } from 'lucide-react'

const highlights = [
  { icon: Users, value: '1,300+ DAU', label: 'Enterprise Users' },
  { icon: Gauge, value: '40% Faster', label: 'API Performance' },
  { icon: Rocket, value: '50% Faster', label: 'Deployments' },
  { icon: Shield, value: '99.9%', label: 'Uptime' },
]

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })
  return (
    <section className="section" id="about" ref={ref}>
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">About <span>Me</span></h2>
          <div className="section-line" />
        </div>
        <motion.div className="about-grid"
          initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <div className="about-text">
            <p>
              I'm a <strong>Full Stack Developer</strong> with 2.5+ years of experience designing and delivering enterprise-grade SaaS platforms. I specialize in building robust backend architectures using <strong>Python FastAPI</strong>, <strong>Node.js</strong>, and modern frontend interfaces with <strong>React.js</strong>.
            </p>
            <p>
              I've architected a multi-tenant AI dashboard backend with JWT auth, RBAC, and Redis-backed session management serving <strong>1,300+ daily active users</strong>. I'm passionate about clean system design, scalable backend architecture, and performance optimization.
            </p>
            <p>
              Currently working at <strong>BITTWOBYTE TECHNOLOGY</strong>, I own end-to-end delivery of enterprise products — from backend architecture to production deployment on AWS.
            </p>
          </div>
          <div className="about-highlights">
            {highlights.map((h, i) => (
              <motion.div key={i} className="highlight"
                initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.1 + 0.3 }}>
                <h.icon size={22} className="highlight-icon" />
                <div className="highlight-text">
                  <div className="hl-value">{h.value}</div>
                  <div className="hl-label">{h.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
