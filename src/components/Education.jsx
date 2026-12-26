import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const educationList = [
  {
    years: '2020 – 2024',
    school: 'Government Engineering College, Rewa (REC)',
    degree: 'B.Tech in Electronics & Communication Engineering • Rewa, India',
    score: 'CGPA: 7.57/10',
  },
  {
    years: '2020',
    school: 'Saraswati Higher Secondary School, Deendayal Dham',
    degree: 'Class XII (MP Board) • Rewa, India',
    score: '81.4%',
  },
  {
    years: '2018',
    school: 'Saraswati Higher Secondary School, Deendayal Dham',
    degree: 'Class X (MP Board) • Rewa, India',
    score: '91.8%',
  },
]

export default function Education() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.gsap-edu-row', {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        })
      }, sectionRef)
      return () => ctx.revert()
    })
    return () => mm.revert()
  }, [])

  return (
    <section className="section" id="education" ref={sectionRef}>
      <div className="container">
        <div className="section-header-editorial">
          <div>
            <div className="section-eyebrow">
              <span className="section-eyebrow-dot" />
              Academic Foundation
            </div>
            <h2 className="section-title">Education</h2>
          </div>
        </div>

        <div className="edu-list">
          {educationList.map((item) => (
            <div key={item.degree} className="edu-row gsap-edu-row">
              <div className="edu-meta">{item.years}</div>
              <div>
                <h3 className="edu-name">{item.school}</h3>
                <div className="edu-degree">{item.degree}</div>
              </div>
              <div className="edu-score">{item.score}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
