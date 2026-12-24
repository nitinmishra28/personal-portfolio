import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion'

const editorialEase = [0.22, 1, 0.36, 1]

const kpis = [
  { target: 1500, suffix: '+', label: 'Enterprise Users' },
  { target: 1000, suffix: '+ DAU', label: 'Education Platform' },
  { target: 70, prefix: '-', suffix: '% Cost', label: 'LLM Token Savings' },
  { target: 170, suffix: '+', label: 'LeetCode Solved' },
]

const jobs = [
  {
    date: 'Nov 2024 – Present · Rewa, M.P.',
    company: 'BitTwoByte Technology Private Limited',
    role: 'Software Engineer (Full Stack)',
    badges: [
      { prefix: '-', target: 70, suffix: '% LLM Costs', variant: 'accent' },
      { prefix: '-', target: 65, suffix: '% Refresh Latency', variant: 'accent' },
      { prefix: '-', target: 40, suffix: '% p95 API', variant: 'accent' },
      { text: 'MSAL SSO + RBAC', variant: 'accent' },
      { text: '99.9% Uptime', variant: 'success' },
    ],
    points: [
      'Led end-to-end delivery of 2 production platforms — an AI analytics dashboard and an education platform — using React.js, FastAPI, Node.js, and MySQL.',
      'Implemented long-term agent memory with Hindsight memory banks to carry context across sessions, and building a self-hosted LLM setup on Amazon SageMaker with RAG.',
      'Architected a dual-path AI refresh engine for scheduled insights: validated queries run directly as SQL, while an autonomous LLM agent loop regenerates and caches queries only on failure or schema change (-70% LLM token costs, -65% refresh latency).',
      'Developed ontology drift detection that hashes business rules against the live schema to invalidate stale SQL and self-heal without manual intervention.',
      'Built an admin impersonation service for customer support with tenant-hierarchy checks, scoped JWT sessions, full audit logs (admin, client, IP, reason), and Redis-backed instant revocation.',
      'Implemented feature-flag RBAC combining tenant entitlements, allocated modules, and role permissions, and integrated Microsoft MSAL (Azure AD) SSO across both platforms.',
      'Cut p95 API response time by 40% through Redis caching, connection pooling, and SQL indexing; containerized services with Docker and deployed to AWS ECS via CI/CD (99.9% uptime).',
    ],
  },
  {
    date: 'Jun 2024 – Sep 2024 · Bengaluru, India',
    company: '3D Engineering Automation LLP (Contract, at DRDO/ADE)',
    role: 'Software Engineer (Contractual)',
    badges: [
      { prefix: '-', target: 70, suffix: '% Manual Effort', variant: 'accent' },
      { prefix: '-', target: 45, suffix: '% Turnaround', variant: 'accent' },
    ],
    points: [
      'Built Python automation pipelines (Pandas, NumPy) to parse and validate defence-grade datasets, cutting manual effort by 70% and reporting turnaround time by 45%.',
    ],
  },
]

function TabularCounter({ target, prefix = '', suffix = '', active }) {
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!active) return
    let rafId
    const start = performance.now()
    const duration = 850

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setVal(Math.round(target * eased))
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [active, target])

  return (
    <>
      {prefix}
      {val.toLocaleString()}
      {suffix}
    </>
  )
}

function TimelineCard({ job, idx }) {
  const cardRef = useRef(null)
  const isCentered = useInView(cardRef, {
    once: false,
    margin: '-25% 0px -25% 0px',
  })
  const hasEntered = useInView(cardRef, { once: true, amount: 0.2 })

  return (
    <div className="exp-card-wrapper" ref={cardRef}>
      <motion.div
        className={`exp-timeline-node${isCentered ? ' active' : ''}`}
        animate={{
          scale: isCentered ? 1.2 : 0.95,
          opacity: isCentered ? 1 : 0.65,
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      />

      <motion.article
        className="exp-card"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, delay: idx * 0.06, ease: editorialEase }}
      >
        <div className="exp-card-top">
          <div>
            <h3 className="exp-company">{job.company}</h3>
            <div className="exp-role">{job.role}</div>
          </div>
          <span className="timeline-date">{job.date}</span>
        </div>

        <div className="exp-badges">
          {job.badges.map((b, bIdx) => (
            <span
              key={bIdx}
              className={`metric-badge${b.variant === 'success' ? ' success' : ''}`}
            >
              {b.target !== undefined ? (
                <TabularCounter
                  target={b.target}
                  prefix={b.prefix}
                  suffix={b.suffix}
                  active={hasEntered}
                />
              ) : (
                b.text
              )}
            </span>
          ))}
        </div>

        <div className="exp-points">
          {job.points.map((p, j) => (
            <div key={j} className="exp-point">
              <span className="exp-point-bullet" />
              <span>{p}</span>
            </div>
          ))}
        </div>
      </motion.article>
    </div>
  )
}

export default function Experience() {
  const sectionRef = useRef(null)
  const kpiRef = useRef(null)
  const kpiInView = useInView(kpiRef, { once: true, amount: 0.3 })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 75%'],
  })

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 28,
    restDelta: 0.001,
  })
  const stickyShiftY = useTransform(scrollYProgress, [0, 1], [0, 14])

  return (
    <section className="section section-subtle" id="work" ref={sectionRef}>
      <div className="container">
        <div className="track-grid">
          <motion.div
            className="track-sticky"
            style={{ y: stickyShiftY }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: editorialEase }}
          >
            <div className="section-eyebrow">
              <span className="section-eyebrow-dot" />
              Engineering Track Record
            </div>

            <h2 className="section-title">
              <span className="masked-line-wrap">
                <motion.span
                  className="masked-line-inner"
                  initial={{ y: '100%' }}
                  whileInView={{ y: '0%' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, ease: editorialEase }}
                >
                  Cost-aware GenAI, enterprise
                </motion.span>
              </span>
              <span className="masked-line-wrap">
                <motion.span
                  className="masked-line-inner"
                  initial={{ y: '100%' }}
                  whileInView={{ y: '0%' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: editorialEase }}
                >
                  security &amp; production SaaS.
                </motion.span>
              </span>
            </h2>

            <div className="track-narrative">
              <p>
                Full Stack AI Engineer with <strong>2.5+ years</strong> of experience
                building production multi-tenant SaaS platforms with{' '}
                <strong>Python (FastAPI)</strong>, <strong>React.js</strong>,{' '}
                <strong>Node.js</strong>, and <strong>MySQL</strong>.
              </p>
              <p>
                Shipped two production platforms serving{' '}
                <strong>1,500+ enterprise users</strong> and{' '}
                <strong>1,000+ daily active users</strong> with cost-aware GenAI
                (RAG, Text-to-SQL agents, Hindsight memory), enterprise security
                (MSAL SSO, audited admin impersonation, feature-flag RBAC), and
                Dockerized deployments on AWS ECS.
              </p>
            </div>

            <div className="track-kpis" ref={kpiRef}>
              {kpis.map((k) => (
                <div key={k.label} className="track-kpi-card">
                  <div className="track-kpi-val">
                    <TabularCounter
                      target={k.target}
                      prefix={k.prefix}
                      suffix={k.suffix}
                      active={kpiInView}
                    />
                  </div>
                  <div className="track-kpi-label">{k.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="track-timeline-wrap">
            <div className="track-progress-rail" aria-hidden="true">
              <motion.div
                className="track-progress-fill"
                style={{ scaleY: lineScaleY }}
              />
            </div>

            <div className="track-timeline">
              {jobs.map((job, idx) => (
                <TimelineCard key={job.company} job={job} idx={idx} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
