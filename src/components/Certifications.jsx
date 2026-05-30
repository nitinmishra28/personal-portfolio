import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, ExternalLink } from 'lucide-react'

const certs = [
  {
    title: "Generative AI Solution Development",
    issuer: "Databricks",
    date: "Jan 2026",
    image: "/images/databricks.png",
    link: "https://credentials.databricks.com/b0d888cb-5d37-46a4-9d7f-b91af2cbbdf9"
  },
  {
    title: "Postman API Fundamentals Student Expert",
    issuer: "Postman",
    date: "Sep 2025",
    image: "/images/postman.png",
    link: "#"
  },
  {
    title: "Python Certification",
    issuer: "HackerRank",
    date: "2026",
    image: null,
    icon: true,
    link: "https://www.hackerrank.com/"
  },
  {
    title: "Python for Complete Beginners",
    issuer: "Udemy",
    date: "Jan 2026",
    image: null,
    icon: true,
    link: "#"
  },
  {
    title: "React JS Certification",
    issuer: "Udemy",
    date: "Jul 2023",
    image: null,
    icon: true,
    link: "#"
  },
  {
    title: "Programming in C++",
    issuer: "Udemy",
    date: "Jun 2023",
    image: null,
    icon: true,
    link: "#"
  }
]

export default function Certifications() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  
  return (
    <section className="section" id="certifications" ref={ref}>
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">Licenses & <span>Certifications</span></h2>
          <div className="section-line" />
          <p className="section-subtitle">Professional milestones and continuous learning</p>
        </div>
        
        <div className="certs-grid">
          {certs.map((cert, idx) => (
            <motion.a 
              href={cert.link} 
              target="_blank" 
              rel="noreferrer" 
              className="cert-card" 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="cert-img-wrapper">
                {cert.image ? (
                  <img src={cert.image} alt={cert.title} className="cert-img" />
                ) : (
                  <div className="cert-placeholder">
                    <Award size={32} />
                  </div>
                )}
              </div>
              <div className="cert-content">
                <h3 className="cert-title">{cert.title}</h3>
                <div className="cert-issuer">{cert.issuer}</div>
                <div className="cert-date">Issued {cert.date}</div>
              </div>
              <ExternalLink size={16} className="cert-link-icon" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
