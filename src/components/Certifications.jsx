import { motion } from 'framer-motion'
import { Award, ExternalLink } from 'lucide-react'

const certs = [
  {
    title: 'Generative AI Solution Development',
    issuer: 'Databricks',
    date: 'Jan 2026',
    image: '/images/databricks.png',
    link: 'https://credentials.databricks.com/b0d888cb-5d37-46a4-9d7f-b91af2cbbdf9',
  },
  {
    title: 'Postman API Fundamentals Student Expert',
    issuer: 'Postman',
    date: 'Sep 2025',
    image: '/images/postman.png',
    link: '#',
  },
  {
    title: 'Python Certification',
    issuer: 'HackerRank',
    date: '2026',
    image: null,
    link: 'https://www.hackerrank.com/',
  },
  {
    title: 'Python for Complete Beginners',
    issuer: 'Udemy',
    date: 'Jan 2026',
    image: null,
    link: '#',
  },
  {
    title: 'React JS Certification',
    issuer: 'Udemy',
    date: 'Jul 2023',
    image: null,
    link: '#',
  },
  {
    title: 'Programming in C++',
    issuer: 'Udemy',
    date: 'Jun 2023',
    image: null,
    link: '#',
  },
]

export default function Certifications() {
  return (
    <section className="section section-subtle" id="certifications">
      <div className="container">
        <div className="section-header-editorial">
          <div>
            <div className="section-eyebrow">
              <span className="section-eyebrow-dot" />
              Verified Credentials
            </div>
            <h2 className="section-title">Licenses &amp; Certifications</h2>
          </div>
          <p className="section-subtitle">
            Professional milestones and continuous systems engineering learning.
          </p>
        </div>

        <div className="certs-grid">
          {certs.map((cert, idx) => (
            <motion.a
              key={cert.title}
              href={cert.link}
              target="_blank"
              rel="noreferrer"
              className="cert-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
            >
              <div>
                <div className="cert-top" style={{ marginBottom: '0.85rem' }}>
                  <div className="cert-thumb">
                    {cert.image ? (
                      <img src={cert.image} alt={cert.title} />
                    ) : (
                      <Award size={20} />
                    )}
                  </div>
                  <ExternalLink size={15} color="#71717A" />
                </div>
                <h3 className="cert-title">{cert.title}</h3>
              </div>

              <div className="cert-footer">
                <span className="cert-issuer">{cert.issuer}</span>
                <span className="cert-date">Issued {cert.date}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
