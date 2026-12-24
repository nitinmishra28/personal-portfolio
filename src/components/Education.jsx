import { motion } from 'framer-motion'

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
  return (
    <section className="section" id="education">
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

        <motion.div
          className="edu-list"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
        >
          {educationList.map((item) => (
            <div key={item.degree} className="edu-row">
              <div className="edu-meta">{item.years}</div>
              <div>
                <h3 className="edu-name">{item.school}</h3>
                <div className="edu-degree">{item.degree}</div>
              </div>
              <div className="edu-score">{item.score}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
