import { useState, useEffect, useRef } from 'react'
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from 'framer-motion'
import {
  LayoutDashboard,
  GraduationCap,
  Users,
  Gauge,
  CreditCard,
  Zap,
  Play,
  Pause,
} from 'lucide-react'

const editorialEase = [0.22, 1, 0.36, 1]

const karmadaStages = [
  {
    id: 'canvas',
    step: '01',
    name: 'AI Canvas & RBAC',
    endpoint: 'POST /api/v1/canvas/workspace',
    latency: '1,500+ Users',
    payload: `{
  "workspace": "dnd-kit + AG Grid + ECharts",
  "auth": "Microsoft MSAL SSO + Feature-Flag RBAC",
  "impersonation": "Scoped JWT + Redis Revocation + Audit Log",
  "sharing": "permission_based_folders_and_templates"
}`,
    note: 'Drag-and-drop BI workspace with persistent layouts, folders, templates, MSAL SSO, feature-flag RBAC, and audited admin impersonation.',
  },
  {
    id: 'sql',
    step: '02',
    name: 'Agentic SQL & AST',
    endpoint: 'POST /api/v1/agent/text-to-sql',
    latency: 'Read-Only AST',
    payload: `{
  "pipeline": "Agentic RAG + Tool Calling",
  "tenant_routing": "org_tenant_isolated_db",
  "ast_guard": "SQLGlot AST (Blocks DML/DDL & system tables)",
  "execution": "SELECT verified_read_only_query"
}`,
    note: 'Per-tenant database routing with SQLGlot AST validation blocking DML/DDL and system-table access so agents strictly run read-only queries.',
  },
  {
    id: 'refresh',
    step: '03',
    name: 'Dual-Path Refresh',
    endpoint: 'TASK /scheduler/kpi-wallet-refresh',
    latency: '-70% Token Cost',
    payload: `{
  "engine": "Dual-Path AI Refresh + Ontology Drift Detection",
  "schema_hash": "sha256:9f82c1_match",
  "path_taken": "DIRECT_SQL_CACHE (-65% latency)",
  "llm_fallback": "Triggered only on failure or schema drift"
}`,
    note: 'Validated scheduled insights run directly as SQL; an autonomous LLM loop regenerates queries only on failure or ontology schema drift (-70% token costs, -65% latency).',
  },
  {
    id: 'memory',
    step: '04',
    name: 'Memory & SageMaker',
    endpoint: 'POST /api/v1/insights/ask-why',
    latency: 'Hindsight + Gemini',
    payload: `{
  "agent_memory": "Hindsight memory banks (cross-session)",
  "root_cause_rca": "Gemini 'Ask Why' anomaly explanation",
  "kpi_wallet": "APScheduler + Threshold Alerts + PDF/Excel",
  "local_llm_rag": "Amazon SageMaker + Behaviour Prompts"
}`,
    note: 'Long-term Hindsight memory banks retain context across sessions, paired with Gemini "Ask Why" root-cause analysis, KPI Wallet exports, and SageMaker local LLM.',
  },
]

const digiRoles = [
  {
    id: 'admin',
    step: 'ROLE 01',
    name: 'Admin View',
    endpoint: 'GET /api/admin/analytics',
    stats: [
      { val: '1,000+', lbl: 'Daily Active Users' },
      { val: '500+ / mo', lbl: 'Razorpay Txns' },
      { val: '99.9%', lbl: 'AWS ECS Uptime' },
    ],
    rows: [
      { title: 'Razorpay Fee Gateway', meta: '500+ txns/month · Reconciled' },
      { title: 'Administrator Analytics', meta: 'Multi-role RBAC · JWT Auth' },
      { title: 'AWS S3 Media Delivery', meta: '-30% asset load time' },
    ],
  },
  {
    id: 'teacher',
    step: 'ROLE 02',
    name: 'Teacher View',
    endpoint: 'GET /api/teacher/workspace',
    stats: [
      { val: 'RAG Bot', lbl: 'Role-Specific AI' },
      { val: '-30%', lbl: 'Media Load Time' },
      { val: '-40% p95', lbl: 'API Latency' },
    ],
    rows: [
      { title: 'Role-Specific RAG Chatbot', meta: 'Curriculum & attendance Q&A' },
      { title: 'Class & Gradebook APIs', meta: 'MySQL + Redis cached' },
      { title: 'S3 Study Material CDN', meta: 'Optimized media delivery' },
    ],
  },
  {
    id: 'student',
    step: 'ROLE 03',
    name: 'Student View',
    endpoint: 'GET /api/student/portal',
    stats: [
      { val: 'Razorpay', lbl: 'Online Fee Pay' },
      { val: 'MSAL SSO', lbl: 'Azure AD Login' },
      { val: 'JWT RBAC', lbl: 'Scoped Access' },
    ],
    rows: [
      { title: 'Online Fee Payments', meta: 'Razorpay checkout & receipts' },
      { title: 'Student RAG Assistant', meta: 'Role-scoped syllabus help' },
      { title: 'Media & Notes Portal', meta: 'AWS S3 presigned fast load' },
    ],
  },
]

function TiltShowcaseFrame({ children, delay = 0, onPreviewEnter, onPreviewLeave }) {
  const cardRef = useRef(null)
  const normX = useMotionValue(0.5)
  const normY = useMotionValue(0.5)
  const [hovered, setHovered] = useState(false)
  const [sheenPos, setSheenPos] = useState({ x: 50, y: 50 })

  const rotateX = useSpring(useTransform(normY, [0, 1], [3.5, -3.5]), {
    stiffness: 260,
    damping: 26,
  })
  const rotateY = useSpring(useTransform(normX, [0, 1], [-3.5, 3.5]), {
    stiffness: 260,
    damping: 26,
  })

  const handleMouseMove = (e) => {
    if (window.matchMedia('(hover: none), (max-width: 1024px)').matches) return
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    normX.set(px)
    normY.set(py)
    setSheenPos({ x: Math.round(px * 100), y: Math.round(py * 100) })
  }

  const handleMouseLeave = () => {
    normX.set(0.5)
    normY.set(0.5)
    setHovered(false)
    onPreviewLeave?.()
  }

  return (
    <div className="showcase-tilt-wrap">
      <motion.article
        ref={cardRef}
        className="showcase-card"
        style={{ rotateX, rotateY }}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, delay, ease: editorialEase }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => {
          setHovered(true)
          onPreviewEnter?.()
        }}
        onMouseLeave={handleMouseLeave}
      >
        <div
          className="showcase-sheen"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(520px circle at ${sheenPos.x}% ${sheenPos.y}%, rgba(255, 85, 0, 0.055), transparent 60%)`,
          }}
        />
        {children}
      </motion.article>
    </div>
  )
}

function StickyDeckSlot({ children, isLast = false }) {
  const slotRef = useRef(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const { scrollYProgress } = useScroll({
    target: slotRef,
    offset: ['start 96px', 'end 96px'],
  })

  // As the next card rises over this card, scale down (1 -> 0.94), dim (1 -> 0.6), shift up (0 -> -24px)
  const scale = useTransform(scrollYProgress, [0, 1], [1, isLast || isMobile ? 1 : 0.94])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, isLast || isMobile ? 1 : 0.6])
  const y = useTransform(scrollYProgress, [0, 1], [0, isLast || isMobile ? 0 : -24])

  return (
    <div
      ref={slotRef}
      className="deck-slot"
      style={isLast ? { minHeight: 'auto' } : undefined}
    >
      <motion.div
        className="deck-sticky-wrap"
        style={isMobile ? undefined : { scale, opacity, y }}
      >
        {children}
      </motion.div>
    </div>
  )
}

export default function Projects() {
  const [activeStageIdx, setActiveStageIdx] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [activeRoleIdx, setActiveRoleIdx] = useState(0)
  const [cursorLabel, setCursorLabel] = useState(null)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)
  const cursorX = useSpring(mouseX, { stiffness: 420, damping: 32 })
  const cursorY = useSpring(mouseY, { stiffness: 420, damping: 32 })

  useEffect(() => {
    if (!isAutoPlaying) return
    const timer = setInterval(() => {
      setActiveStageIdx((prev) => (prev + 1) % karmadaStages.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [isAutoPlaying])

  const handleSectionMouseMove = (e) => {
    mouseX.set(e.clientX + 14)
    mouseY.set(e.clientY + 14)
  }

  const handleStageSelect = (idx) => {
    setActiveStageIdx(idx)
    setIsAutoPlaying(false)
  }

  const currentStage = karmadaStages[activeStageIdx]
  const currentRole = digiRoles[activeRoleIdx]

  return (
    <section
      className="section"
      id="projects"
      onMouseMove={handleSectionMouseMove}
    >
      <AnimatePresence>
        {cursorLabel && (
          <motion.div
            className="showcase-cursor-pill"
            style={{ x: cursorX, y: cursorY }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.14 }}
          >
            {cursorLabel}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container">
        <div className="section-header-editorial">
          <div>
            <div className="section-eyebrow">
              <span className="section-eyebrow-dot" />
              Featured Production Systems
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
                  Live System Trace Showcases
                </motion.span>
              </span>
            </h2>
          </div>
          <p className="section-subtitle">
            Scroll-stacked interactive architecture deck of the two production
            platforms shipped to 1,500+ enterprise users and 1,000+ daily active users.
          </p>
        </div>

        <div className="deck-container">
          {/* Card 1: KARMADA AI Showcase */}
          <StickyDeckSlot>
            <TiltShowcaseFrame
              onPreviewEnter={() => setCursorLabel('Inspect Node →')}
              onPreviewLeave={() => setCursorLabel(null)}
            >
              <div className="showcase-info">
                <div>
                  <div className="showcase-label">
                    <LayoutDashboard size={14} /> Enterprise AI Analytics Platform
                  </div>
                  <h3 className="showcase-title">KARMADA AI — Enterprise AI Analytics</h3>
                  <p className="showcase-desc">
                    Multi-tenant BI &amp; GenAI analytics platform serving 1,500+ enterprise
                    users. Features drag-and-drop AI Canvas, &ldquo;Ask Why&rdquo; Gemini
                    root-cause analysis, KPI Wallet with APScheduler, SQLGlot-guarded
                    Text-to-SQL agents, Hindsight long-term memory, and SageMaker local LLM.
                  </p>
                  <div className="showcase-tags">
                    {[
                      'FastAPI',
                      'React.js',
                      'dnd-kit',
                      'AG Grid',
                      'ECharts',
                      'Gemini',
                      'SQLGlot',
                      'Hindsight',
                      'SageMaker',
                      'Pinecone',
                      'Redis',
                      'AWS ECS',
                    ].map((tag) => (
                      <span key={tag} className="tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="showcase-metrics-row">
                  <span className="showcase-metric-pill">
                    <Users size={14} /> 1,500+ Users
                  </span>
                  <span className="showcase-metric-pill">
                    <Zap size={14} /> -70% Token Cost
                  </span>
                  <span className="showcase-metric-pill">
                    <Gauge size={14} /> -65% Refresh Latency
                  </span>
                </div>
              </div>

              <div className="showcase-interactive">
                <div className="sim-header">
                  <span className="sim-title">Interactive Pipeline Simulator</span>
                  <div className="sim-status-row">
                    <button
                      type="button"
                      className="sim-cycle-btn"
                      onClick={() => setIsAutoPlaying((p) => !p)}
                      aria-label={isAutoPlaying ? 'Pause auto-cycle' : 'Resume auto-cycle'}
                    >
                      {isAutoPlaying ? (
                        <>
                          <Pause size={10} style={{ display: 'inline', marginRight: 4 }} />
                          Auto-trace
                        </>
                      ) : (
                        <>
                          <Play size={10} style={{ display: 'inline', marginRight: 4 }} />
                          Paused
                        </>
                      )}
                    </button>
                    <span className="trace-latency">{currentStage.latency}</span>
                  </div>
                </div>

                <svg
                  className="pipeline-svg-track"
                  viewBox="0 0 400 18"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <line
                    x1="50"
                    y1="9"
                    x2="350"
                    y2="9"
                    stroke="#E4E4E0"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  <motion.line
                    x1="50"
                    y1="9"
                    x2="350"
                    y2="9"
                    stroke="#FF5500"
                    strokeWidth="2"
                    strokeDasharray="18 282"
                    animate={{ strokeDashoffset: [300, 0] }}
                    transition={{
                      duration: isAutoPlaying ? 3 : 6,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />
                  {[50, 150, 250, 350].map((cx, i) => (
                    <circle
                      key={cx}
                      cx={cx}
                      cy="9"
                      r={i === activeStageIdx ? 4.5 : 3}
                      fill={i === activeStageIdx ? '#FF5500' : '#D0D0CA'}
                    />
                  ))}
                </svg>

                <div className="sim-tabs">
                  {karmadaStages.map((stage, idx) => {
                    const isActive = idx === activeStageIdx
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        className={`sim-tab${isActive ? ' active' : ''}`}
                        onClick={() => handleStageSelect(idx)}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="active-pipeline-pill"
                            className="sim-tab-bg"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          />
                        )}
                        <div className="sim-tab-content">
                          <div className="sim-tab-step">{stage.step}</div>
                          <div className="sim-tab-name">{stage.name}</div>
                        </div>
                      </button>
                    )
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStage.id}
                    className="sim-panel"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="sim-panel-bar">
                      <span className="sim-endpoint">{currentStage.endpoint}</span>
                      <span className="trace-latency">{currentStage.latency}</span>
                    </div>
                    <pre className="sim-json">{currentStage.payload}</pre>
                    <div className="sim-note">{currentStage.note}</div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </TiltShowcaseFrame>
          </StickyDeckSlot>

          {/* Card 2: DIGI-ADHYANN Showcase */}
          <StickyDeckSlot isLast>
            <TiltShowcaseFrame
              delay={0.05}
              onPreviewEnter={() => setCursorLabel('View System →')}
              onPreviewLeave={() => setCursorLabel(null)}
            >
              <div className="showcase-info">
                <div>
                  <div className="showcase-label">
                    <GraduationCap size={14} /> Multi-Role SaaS Platform
                  </div>
                  <h3 className="showcase-title">
                    DIGI-ADHYANN — School Management System
                  </h3>
                  <p className="showcase-desc">
                    Multi-role (Admin, Teacher, Student) RBAC education platform supporting
                    1,000+ daily active users. Integrated Razorpay for online fee payments
                    (500+ transactions/month), administrator analytics dashboards, a
                    role-specific RAG chatbot, and AWS S3 media delivery.
                  </p>
                  <div className="showcase-tags">
                    {[
                      'React.js',
                      'Node.js',
                      'Express.js',
                      'MySQL',
                      'JWT RBAC',
                      'Razorpay',
                      'RAG Chatbot',
                      'AWS S3',
                      'AWS ECS',
                    ].map((tag) => (
                      <span key={tag} className="tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="showcase-metrics-row">
                  <span className="showcase-metric-pill">
                    <Users size={14} /> 1,000+ DAU
                  </span>
                  <span className="showcase-metric-pill">
                    <CreditCard size={14} /> 500+ Txns/mo
                  </span>
                  <span className="showcase-metric-pill">
                    <Gauge size={14} /> -30% Load Time
                  </span>
                </div>
              </div>

              <div className="showcase-interactive">
                <div className="sim-header">
                  <span className="sim-title">Role-Based Dashboard Preview</span>
                  <span className="trace-latency">MySQL · AWS ECS · S3</span>
                </div>

                <div className="sim-tabs three-col">
                  {digiRoles.map((role, idx) => {
                    const isActive = idx === activeRoleIdx
                    return (
                      <button
                        key={role.id}
                        type="button"
                        className={`sim-tab${isActive ? ' active' : ''}`}
                        onClick={() => setActiveRoleIdx(idx)}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="role-tab-indicator"
                            className="sim-tab-bg"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          />
                        )}
                        <div className="sim-tab-content">
                          <div className="sim-tab-step">{role.step}</div>
                          <div className="sim-tab-name">{role.name}</div>
                        </div>
                      </button>
                    )
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentRole.id}
                    className="sim-panel"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="sim-panel-bar">
                      <span className="sim-endpoint">{currentRole.endpoint}</span>
                      <span className="trace-latency">RBAC Verified</span>
                    </div>

                    <div className="mini-dash-grid">
                      {currentRole.stats.map((st) => (
                        <div key={st.lbl} className="mini-dash-stat">
                          <div className="mini-dash-val">{st.val}</div>
                          <div className="mini-dash-lbl">{st.lbl}</div>
                        </div>
                      ))}
                    </div>

                    <div className="mini-dash-list">
                      {currentRole.rows.map((row) => (
                        <div key={row.title} className="mini-dash-row">
                          <span>{row.title}</span>
                          <span className="mini-dash-row-meta">{row.meta}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </TiltShowcaseFrame>
          </StickyDeckSlot>
        </div>
      </div>
    </section>
  )
}
