import { useState, useRef, Suspense, lazy } from 'react'
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from 'framer-motion'
import { ArrowRight, Download, ArrowUpRight, Code2 } from 'lucide-react'
import MagneticButton from './MagneticButton'
import { HeroThreeBackdrop } from './ThreeBackdrop'
import ScrambleText from './ScrambleText'

const NeuralCore3D = lazy(() => import('./NeuralCore3D'))

const editorialEase = [0.22, 1, 0.36, 1]

const LinkedinIcon = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const GithubIcon = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)

const archModes = [
  {
    id: 'saas',
    tabLabel: '01 SaaS Core',
    nodes: [
      { tier: 'Client', title: 'React.js UI' },
      { tier: 'API', title: 'FastAPI / Node.js', accent: true },
      { tier: 'Data', title: 'MySQL + Redis' },
    ],
    metrics: [
      { text: '1,500+ Enterprise Users', highlight: true },
      { text: '1,000+ DAU' },
      { text: '+40% API Speed' },
    ],
  },
  {
    id: 'rag',
    tabLabel: '02 RAG & Text-to-SQL',
    nodes: [
      { tier: 'Input', title: 'User Query' },
      { tier: 'Guardrail', title: 'SQLGlot AST + LangChain', accent: true },
      { tier: 'Model', title: 'Qwen / Vector Store' },
    ],
    metrics: [
      { text: '-70% LLM Cost', highlight: true },
      { text: 'Zero Hallucinated SQL' },
    ],
  },
  {
    id: 'cloud',
    tabLabel: '03 Cloud & Auth',
    nodes: [
      { tier: 'Identity', title: 'Microsoft MSAL SSO' },
      { tier: 'Security', title: 'JWT + RBAC', accent: true },
      { tier: 'Infra', title: 'Docker + AWS ECS CI/CD' },
    ],
    metrics: [
      { text: '99.9% Uptime', highlight: true },
      { text: '-50% Deploy Time' },
    ],
  },
]

function DashedFlowArrow() {
  return (
    <svg className="bp-arrow-svg" viewBox="0 0 26 16" aria-hidden="true">
      <line
        x1="2"
        y1="8"
        x2="21"
        y2="8"
        stroke="#D0D0CA"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      <motion.line
        x1="2"
        y1="8"
        x2="21"
        y2="8"
        stroke="#FF5500"
        strokeWidth="1.75"
        strokeDasharray="6 18"
        animate={{ strokeDashoffset: [24, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
      />
      <path
        d="M 17 4 L 22 8 L 17 12"
        fill="none"
        stroke="#FF5500"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Hero({ onOpenChat }) {
  const heroRef = useRef(null)
  const [activeModeIdx, setActiveModeIdx] = useState(0)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const leftY = useTransform(scrollYProgress, [0, 1], [0, 24])
  const rightY = useTransform(scrollYProgress, [0, 1], [0, -24])

  // Interactive architectural blueprint grid cursor illumination & shift
  const pointerX = useMotionValue(-400)
  const pointerY = useMotionValue(-400)
  const smoothX = useSpring(pointerX, { stiffness: 280, damping: 32 })
  const smoothY = useSpring(pointerY, { stiffness: 280, damping: 32 })
  const gridShiftX = useTransform(smoothX, [0, 1400], [-6, 6])
  const gridShiftY = useTransform(smoothY, [0, 800], [-6, 6])
  const blueprintMask = useMotionTemplate`radial-gradient(280px circle at ${smoothX}px ${smoothY}px, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.35) 55%, transparent 100%)`

  const handleHeroMouseMove = (e) => {
    const rect = heroRef.current?.getBoundingClientRect()
    if (!rect) return
    pointerX.set(e.clientX - rect.left)
    pointerY.set(e.clientY - rect.top)
  }

  const handleHeroMouseLeave = () => {
    pointerX.set(-400)
    pointerY.set(-400)
  }

  const activeMode = archModes[activeModeIdx]

  return (
    <section
      className="hero hero-section"
      id="home"
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
    >
      <div className="hero-blueprint-base" aria-hidden="true" />
      <HeroThreeBackdrop />
      <motion.div
        className="hero-blueprint-active"
        aria-hidden="true"
        style={{
          x: gridShiftX,
          y: gridShiftY,
          maskImage: blueprintMask,
          WebkitMaskImage: blueprintMask,
        }}
      />

      <div className="container">
        <div className="hero-grid">
          <motion.div style={{ y: leftY }}>
            <motion.div
              className="status-pill shimmer-badge"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: editorialEase }}
            >
              <span className="status-dot" />
              <ScrambleText text="Available for Full Stack & AI Engineering Roles" />
            </motion.div>

            <h1 className="hero-headline">
              <span className="masked-line-wrap">
                <motion.span
                  className="masked-line-inner"
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.65, ease: editorialEase }}
                >
                  Nitin Mishra —
                </motion.span>
              </span>
              <span className="masked-line-wrap">
                <motion.span
                  className="masked-line-inner hero-headline-muted"
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.65, delay: 0.08, ease: editorialEase }}
                >
                  Full Stack AI Engineer.
                </motion.span>
              </span>
            </h1>

            <motion.p
              className="hero-value-prop"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: editorialEase }}
            >
              2.5+ years building production multi-tenant SaaS platforms with{' '}
              <strong>Python (FastAPI)</strong>, <strong>React.js</strong>,{' '}
              <strong>Node.js</strong>, and <strong>MySQL</strong>. Shipped two
              platforms serving <strong>1,500+ enterprise users</strong> and{' '}
              <strong>1,000+ daily active users</strong> with cost-aware GenAI,
              enterprise security, and Dockerized AWS ECS deployments.
            </motion.p>

            <motion.div
              className="hero-ctas"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: editorialEase }}
            >
              <MagneticButton as="a" href="#projects" className="btn btn-primary">
                Explore Live Systems <ArrowRight size={16} />
              </MagneticButton>
              <MagneticButton
                as="a"
                href="/Nitin_Mishra_Resume.pdf"
                download="Nitin_Mishra_Resume.pdf"
                className="btn btn-outline"
              >
                <Download size={16} /> Download Resume
              </MagneticButton>
            </motion.div>

            <motion.div
              className="telemetry-strip"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
            >
              <span className="telemetry-item">
                <strong>2.5+ Yrs</strong> Experience
              </span>
              <span className="telemetry-sep">·</span>
              <span className="telemetry-item">
                <strong>1,500+</strong> Enterprise Users
              </span>
              <span className="telemetry-sep">·</span>
              <span className="telemetry-item">
                <strong>1,000+</strong> DAU
              </span>
              <span className="telemetry-sep">·</span>
              <span className="telemetry-item">
                <strong>-70%</strong> LLM Costs
              </span>
              <span className="telemetry-sep">·</span>
              <span className="telemetry-item">
                <strong>170+</strong> LeetCode
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column: Engineer Profile & Interactive System Blueprint Card */}
          <motion.div
            style={{ y: rightY }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: editorialEase }}
          >
            <div className="blueprint-card border-beam-card">
              <span className="border-beam" aria-hidden="true" />
              {/* Editorial Identity Header */}
              <div className="bp-header">
                <div className="bp-identity">
                  <img
                    src="/images/profile.jpg"
                    alt="Nitin Mishra"
                    className="bp-avatar"
                  />
                  <div>
                    <div className="bp-name">Nitin Mishra</div>
                    <div className="bp-role">
                      Software Engineer · BitTwoByte Technology
                    </div>
                  </div>
                </div>

                <div className="bp-socials">
                  <a
                    href="https://github.com/nitinmishra28"
                    target="_blank"
                    rel="noreferrer"
                    className="bp-social-link"
                    aria-label="GitHub"
                    title="GitHub"
                  >
                    <GithubIcon size={15} />
                  </a>
                  <a
                    href="https://linkedin.com/in/nitin-mishra-970262222"
                    target="_blank"
                    rel="noreferrer"
                    className="bp-social-link"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                  >
                    <LinkedinIcon size={15} />
                  </a>
                  <a
                    href="https://leetcode.com/u/nitinmishra1164/"
                    target="_blank"
                    rel="noreferrer"
                    className="bp-social-link"
                    aria-label="LeetCode"
                    title="LeetCode"
                  >
                    <Code2 size={15} />
                  </a>
                </div>
              </div>

              {/* Interactive 3-Mode Production Architecture Switcher */}
              <div className="bp-body">
                <div className="bp-tabs-header">
                  <span className="bp-section-kicker">
                    <ScrambleText text="Production Architecture" />
                  </span>
                  <span className="bp-section-kicker" style={{ color: 'var(--accent)' }}>
                    Live 3D Blueprint
                  </span>
                </div>

                {/* Live Interactive Three.js 3D Geodesic Core */}
                <div className="bp-webgl-stage">
                  <Suspense fallback={<div style={{ height: '148px' }} />}>
                    <NeuralCore3D activeMode={activeModeIdx} height={148} />
                  </Suspense>
                  <span className="bp-webgl-badge">
                    <span className="bp-webgl-dot" />
                    WEBGL · 60FPS · {activeMode.tabLabel}
                  </span>
                </div>

                <div className="bp-tabs" role="tablist" aria-label="Architecture modes">
                  {archModes.map((mode, idx) => {
                    const isActive = idx === activeModeIdx
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`bp-tab${isActive ? ' active' : ''}`}
                        onClick={() => setActiveModeIdx(idx)}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="hero-arch-tab"
                            className="bp-tab-pill"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          />
                        )}
                        <span className="bp-tab-label">{mode.tabLabel}</span>
                      </button>
                    )
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMode.id}
                    className="bp-diagram-stage"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: editorialEase }}
                  >
                    <div className="bp-flow-row">
                      {activeMode.nodes.map((node, idx) => (
                        <div key={node.title} style={{ display: 'contents' }}>
                          <div
                            className={`bp-node${node.accent ? ' accent-node' : ''}`}
                          >
                            <span className="bp-node-tier">{node.tier}</span>
                            <span className="bp-node-title">{node.title}</span>
                          </div>
                          {idx < activeMode.nodes.length - 1 && <DashedFlowArrow />}
                        </div>
                      ))}
                    </div>

                    <div className="bp-metrics-strip">
                      {activeMode.metrics.map((m) => (
                        <span
                          key={m.text}
                          className={`bp-metric-chip${m.highlight ? ' highlight' : ''}`}
                        >
                          {m.text}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Card Footer Action */}
              <div className="bp-footer">
                <span className="bp-footer-status">
                  <span className="bp-footer-dot" />
                  Currently shipping enterprise GenAI &amp; SaaS
                </span>
                <button
                  type="button"
                  className="bp-chat-cta"
                  onClick={onOpenChat}
                >
                  Open AI Chat <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
