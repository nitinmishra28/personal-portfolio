import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { LayoutDashboard, GraduationCap, Users, Gauge, Activity, Rocket } from 'lucide-react'

const projects = [
  {
    icon: LayoutDashboard,
    name: 'KARMADA AI — Enterprise AI Dashboard',
    tags: ['FastAPI', 'Python', 'Redis', 'AWS EC2', 'AWS ECS', 'Docker', 'RAG', 'LangChain', 'Gen AI'],
    desc: 'Multi-tenant AI-based intelligent dashboard and chatbot platform. Designed software architecture, implemented Retrieval-Augmented Generation (RAG) using LangChain, and deployed containerized services on AWS.',
    metrics: [
      { icon: Users, label: 'Enterprise AI' },
      { icon: Gauge, label: 'FastAPI' },
    ],
  },
  {
    icon: GraduationCap,
    name: 'DIGI-ADHYANN — School Management System',
    tags: ['ReactJS', 'Node.js', 'ExpressJS', 'MySQL', 'AWS ECS', 'AWS S3'],
    desc: 'Full-stack school administration platform with multi-role support (Admin, Teacher, Student) deployed on AWS ECS. RESTful APIs with role-based access, AWS S3 asset storage, and automated CI/CD pipelines.',
    metrics: [
      { icon: Activity, label: '99.9% Uptime' },
      { icon: Rocket, label: '50% Faster Deploy' },
    ],
  },
]

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <section className="section" id="projects" ref={ref}>
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">Featured <span>Projects</span></h2>
          <div className="section-line" />
          <p className="section-subtitle">Enterprise-grade products built from scratch</p>
        </div>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <motion.div key={i} className="project-card"
              initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.2 + 0.2 }}>
              <div className="project-accent" />
              <div className="project-body">
                <div className="project-header">
                  <p.icon size={22} className="project-icon" />
                  <h3 className="project-name">{p.name}</h3>
                </div>
                <div className="project-tags">
                  {p.tags.map((t, j) => <span key={j} className="tag">{t}</span>)}
                </div>
                <p className="project-desc">{p.desc}</p>
                <div className="project-metrics">
                  {p.metrics.map((m, j) => (
                    <div key={j} className="metric"><m.icon size={14} />{m.label}</div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
