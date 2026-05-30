import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { GraduationCap } from 'lucide-react'

export default function Education() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })
  return (
    <section className="section" id="education" ref={ref}>
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">Education</h2>
          <div className="section-line" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <motion.div className="edu-card"
            initial={{ opacity: 0, scale: 0.95 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.5 }}>
            <div className="edu-icon"><GraduationCap size={30} /></div>
            <div>
              <h3 className="edu-name">Government Engineering College, Rewa</h3>
              <div className="edu-details">
                B.Tech — Electronics & Communication Engineering • CGPA: 7.57 • 2020–2024 • Rewa, India
              </div>
            </div>
          </motion.div>
          <motion.div className="edu-card"
            initial={{ opacity: 0, scale: 0.95 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.5, delay: 0.1 }}>
            <div className="edu-icon"><GraduationCap size={30} /></div>
            <div>
              <h3 className="edu-name">Saraswati Higher Secondary School, Deendayal Dham</h3>
              <div className="edu-details">
                Class XII (MP Board) • 81.4% • 2020 • Rewa, India
              </div>
            </div>
          </motion.div>
          <motion.div className="edu-card"
            initial={{ opacity: 0, scale: 0.95 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.5, delay: 0.2 }}>
            <div className="edu-icon"><GraduationCap size={30} /></div>
            <div>
              <h3 className="edu-name">Saraswati Higher Secondary School, Deendayal Dham</h3>
              <div className="edu-details">
                Class X (MP Board) • 91.8% • 2018 • Rewa, India
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
