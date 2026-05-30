import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { CheckCircle2 } from 'lucide-react'

const jobs = [
  {
    date: 'Nov 2024 – Present',
    company: 'BITTWOBYTE TECHNOLOGY PVT. LTD.',
    role: 'Software Engineer (Full Stack)',
    points: [
      'Owned end-to-end delivery of 2 enterprise products — an AI SaaS dashboard and a school management system — serving 1,300+ daily active users.',
      'Reduced average API response time by 40% and improved frontend rendering performance by 35% through targeted optimizations.',
      'Eliminated 100% of manual authentication overhead by integrating Microsoft SSO (MSAL) and reduced support tickets by 40% via Gen AI chatbot.',
      'Achieved 99.9% production uptime and 50% faster deployment cycles by containerizing services on AWS ECS with CI/CD pipelines.',
    ],
  },
  {
    date: 'Jun 2024 – Sep 2024',
    company: '3D ENGINEERING AUTOMATION LLP (at DRDO/ADE)',
    role: 'Software Engineer (Contractual)',
    points: [
      'Developed Python automation scripts for parsing defence-grade datasets using Pandas and NumPy, reducing manual effort by 70% and turnaround time by 45%.',
    ],
  },
  {
    date: 'May 2023 – Aug 2023',
    company: 'Smashing Infolabs Pvt Ltd',
    role: 'React JS Developer Intern',
    points: [
      'Revamped a key client-facing product by delivering 10+ new features including reusable React components, authentication flows, and advanced search filters.',
      'Boosted customer satisfaction by 50% and reduced page load time by 25% through performance optimizations and smooth backend integrations.',
    ],
  },
]

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <section className="section" id="experience" ref={ref} style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">Work <span>Experience</span></h2>
          <div className="section-line" />
        </div>
        <div className="timeline">
          {jobs.map((job, i) => (
            <motion.div key={i} className="timeline-item"
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.2 + 0.2 }}>
              <div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-date">{job.date}</div>
                <div className="timeline-company">{job.company}</div>
                <div className="timeline-role">{job.role}</div>
                <div className="timeline-points">
                  {job.points.map((p, j) => (
                    <div key={j} className="timeline-point">
                      <CheckCircle2 size={14} /><span>{p}</span>
                    </div>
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
