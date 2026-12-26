import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Award, ExternalLink, CheckCircle2 } from 'lucide-react'
import SpotlightCard from './SpotlightCard'

gsap.registerPlugin(ScrollTrigger)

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
    link: null,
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
    link: null,
  },
  {
    title: 'React JS Certification',
    issuer: 'Udemy',
    date: 'Jul 2023',
    image: null,
    link: null,
  },
  {
    title: 'Programming in C++',
    issuer: 'Udemy',
    date: 'Jun 2023',
    image: null,
    link: null,
  },
]

export default function Certifications() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.gsap-cert-card', {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        })
      }, sectionRef)
      return () => ctx.revert()
    })
    return () => mm.revert()
  }, [])

  return (
    <section className="section section-subtle" id="certifications" ref={sectionRef}>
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
          {certs.map((cert) => {
            const isExternal = Boolean(cert.link)
            const cardProps = isExternal
              ? {
                  as: 'a',
                  href: cert.link,
                  target: '_blank',
                  rel: 'noreferrer',
                }
              : { as: 'article' }

            return (
              <SpotlightCard
                key={cert.title}
                className="cert-card gsap-cert-card"
                {...cardProps}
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
                    {isExternal ? (
                      <ExternalLink size={15} color="#71717A" />
                    ) : (
                      <span className="cert-verified-pill">
                        <CheckCircle2 size={12} /> Verified
                      </span>
                    )}
                  </div>
                  <h3 className="cert-title">{cert.title}</h3>
                </div>

                <div className="cert-footer">
                  <span className="cert-issuer">{cert.issuer}</span>
                  <span className="cert-date">Issued {cert.date}</span>
                </div>
              </SpotlightCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
