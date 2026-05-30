import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Layout, Server, Database, Wrench } from 'lucide-react'

const categories = [
  { icon: Layout, title: 'Frontend', items: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux Toolkit', 'Axios'] },
  { icon: Server, title: 'Backend', items: ['Python', 'FastAPI', 'Flask', 'Node.js', 'Express.js', 'RESTful APIs', 'JWT Auth', 'Redis'] },
  { icon: Database, title: 'Databases & Cloud', items: ['MySQL', 'MongoDB', 'PostgreSQL', 'AWS ECS', 'AWS EC2', 'AWS S3', 'Docker', 'CI/CD'] },
  { icon: Wrench, title: 'Tools & Languages', items: ['Git', 'GitHub', 'Postman', 'C', 'C++', 'Pandas', 'NumPy', 'Agile/Scrum'] },
]

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <section className="section" id="skills" ref={ref} style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">Technical <span>Skills</span></h2>
          <div className="section-line" />
        </div>
        <div className="skills-grid">
          {categories.map((c, i) => (
            <motion.div key={i} className="skill-card"
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.1 + 0.2 }}>
              <div className="skill-card-header">
                <c.icon size={20} />
                <h3 className="skill-card-title">{c.title}</h3>
              </div>
              <div className="skill-items">
                {c.items.map((s, j) => <span key={j} className="skill-item">{s}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
