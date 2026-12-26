import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Layers, Cpu, Database } from 'lucide-react'
import SpotlightCard from './SpotlightCard'
import { SystemsThreeBackdrop } from './ThreeBackdrop'

gsap.registerPlugin(ScrollTrigger)

const editorialEase = [0.22, 1, 0.36, 1]

const tiers = [
  {
    id: 'client',
    step: '01 · Signals In',
    title: 'Frontend & Languages',
    icon: Layers,
    desc: 'Interactive SaaS workspaces, BI canvases, and enterprise authentication.',
    nodes: [
      'React.js',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'MSAL',
      'Python',
      'C',
      'C++',
      'Pandas',
      'NumPy',
    ],
  },
  {
    id: 'ai-backend',
    step: '02 · Processing',
    title: 'Backend & GenAI Systems',
    icon: Cpu,
    desc: 'FastAPI/Node microservices, RAG pipelines, Hindsight agent memory, and Gemini/local LLMs.',
    nodes: [
      'FastAPI',
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'JWT Auth',
      'SQLAlchemy',
      'Pydantic',
      'RAG Pipelines',
      'Local LLM Deployment',
      'Agent Memory (Hindsight)',
      'Vector DB (Pinecone)',
      'Prompt Engineering',
      'LLM Integration (Gemini)',
    ],
  },
  {
    id: 'cloud-data',
    step: '03 · Production Out',
    title: 'Databases, DevOps & AWS',
    icon: Database,
    desc: 'Relational/vector persistence, Redis caching, SageMaker inference, and ECS CI/CD.',
    nodes: [
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Docker',
      'AWS SageMaker',
      'AWS ECS',
      'AWS EC2',
      'AWS S3',
      'CI/CD',
      'Git',
      'GitHub',
    ],
  },
]

const connections = {
  'React.js': {
    targets: ['FastAPI', 'Node.js', 'Express.js', 'RESTful APIs', 'JWT Auth', 'MSAL', 'AWS S3'],
    trace: 'React.js + Tailwind CSS → MSAL / JWT Auth → FastAPI & Node.js → AWS ECS',
  },
  FastAPI: {
    targets: ['React.js', 'SQLAlchemy', 'Pydantic', 'RAG Pipelines', 'Redis', 'AWS ECS', 'Docker'],
    trace: 'React.js → FastAPI + Pydantic + SQLAlchemy → Redis & RAG Pipelines → AWS ECS',
  },
  'RAG Pipelines': {
    targets: ['FastAPI', 'Vector DB (Pinecone)', 'Agent Memory (Hindsight)', 'LLM Integration (Gemini)', 'AWS SageMaker'],
    trace: 'RAG Pipelines → Pinecone + Hindsight Memory → Gemini / AWS SageMaker Local LLM',
  },
  'Agent Memory (Hindsight)': {
    targets: ['RAG Pipelines', 'FastAPI', 'LLM Integration (Gemini)', 'PostgreSQL'],
    trace: 'Hindsight Memory Banks → Cross-session context recall → FastAPI Agentic Loop',
  },
  'Local LLM Deployment': {
    targets: ['AWS SageMaker', 'RAG Pipelines', 'Prompt Engineering', 'Docker'],
    trace: 'Amazon SageMaker → Self-hosted LLM + RAG + Behaviour Prompts',
  },
  'LLM Integration (Gemini)': {
    targets: ['RAG Pipelines', 'Prompt Engineering', 'FastAPI', 'Redis'],
    trace: 'Prompt Engineering → Gemini RCA ("Ask Why") & Dual-Path SQL Refresh (-70% cost)',
  },
  Redis: {
    targets: ['FastAPI', 'JWT Auth', 'Node.js', 'AWS ECS'],
    trace: 'FastAPI / JWT Auth → Redis sub-5ms cache & instant token revocation (-40% p95)',
  },
  MySQL: {
    targets: ['SQLAlchemy', 'FastAPI', 'Node.js', 'Express.js', 'AWS ECS'],
    trace: 'SQLAlchemy / Node.js → Pooled MySQL + indexing → KARMADA AI & DIGI-ADHYANN',
  },
  'AWS SageMaker': {
    targets: ['Local LLM Deployment', 'RAG Pipelines', 'Docker', 'Python'],
    trace: 'Python RAG + Behaviour Prompts → Amazon SageMaker self-hosted LLM',
  },
  'AWS ECS': {
    targets: ['Docker', 'CI/CD', 'FastAPI', 'Node.js', 'Redis'],
    trace: 'GitHub CI/CD → Docker containers → AWS ECS production cluster (99.9% uptime)',
  },
}

function FlowConnectorSVG({ highlighted }) {
  return (
    <div className="arch-connector" aria-hidden="true">
      <svg className="arch-connector-svg" viewBox="0 0 44 44">
        <path
          d="M 4 22 L 36 22 M 29 15 L 36 22 L 29 29"
          fill="none"
          stroke={highlighted ? '#FF5500' : '#D0D0CA'}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <motion.path
          d="M 4 22 L 36 22"
          fill="none"
          stroke="#FF5500"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="10 26"
          animate={{ strokeDashoffset: [36, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        />
      </svg>
    </div>
  )
}

export default function Skills() {
  const [selectedNode, setSelectedNode] = useState(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.gsap-arch-tier', {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        })
      }, sectionRef)
      return () => ctx.revert()
    })
    return () => mm.revert()
  }, [])

  const activeInfo = selectedNode
    ? connections[selectedNode] || {
        targets: [],
        trace: `${selectedNode} → Integrated across multi-tenant SaaS & GenAI production workflows`,
      }
    : {
        targets: [],
        trace: 'Hover or click any skill chip to highlight its connected pipeline path.',
      }

  return (
    <section
      className="section section-subtle section-with-canvas"
      id="systems"
      ref={sectionRef}
      onMouseLeave={() => setSelectedNode(null)}
    >
      <SystemsThreeBackdrop />

      <div className="container section-canvas-content">
        <div className="section-header-editorial">
          <div>
            <div className="section-eyebrow">
              <span className="section-eyebrow-dot" />
              Signals In → Production Out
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
                  System Architecture &amp; Stack
                </motion.span>
              </span>
            </h2>
          </div>
          <p className="section-subtitle">
            Hover or click any technology to trace how client signals flow through
            FastAPI/GenAI orchestration and AWS infrastructure.
          </p>
        </div>

        <div className="arch-flow">
          {tiers.map((tier, idx) => {
            const Icon = tier.icon
            const hasActiveOrConnected =
              Boolean(selectedNode) &&
              tier.nodes.some(
                (n) => n === selectedNode || activeInfo.targets.includes(n)
              )
            return (
              <div key={tier.id} style={{ display: 'contents' }}>
                <SpotlightCard
                  className={`arch-tier gsap-arch-tier${
                    hasActiveOrConnected ? ' tier-highlighted' : ''
                  }`}
                >
                  <div className="arch-tier-header">
                    <div>
                      <div className="arch-tier-step">{tier.step}</div>
                      <h3 className="arch-tier-title">{tier.title}</h3>
                    </div>
                    <Icon size={18} color={hasActiveOrConnected ? '#FF5500' : '#71717A'} />
                  </div>

                  <p className="arch-tier-sub">{tier.desc}</p>

                  <div className="arch-nodes">
                    {tier.nodes.map((node) => {
                      const isActive = selectedNode === node
                      const isConnected = activeInfo.targets.includes(node)
                      const isDimmed = Boolean(selectedNode) && !isActive && !isConnected
                      return (
                        <button
                          key={node}
                          type="button"
                          className={`arch-node${isActive ? ' active' : ''}${
                            isConnected ? ' connected' : ''
                          }${isDimmed ? ' dimmed' : ''}`}
                          onMouseEnter={() => setSelectedNode(node)}
                          onClick={() =>
                            setSelectedNode((prev) => (prev === node ? null : node))
                          }
                        >
                          {node}
                        </button>
                      )
                    })}
                  </div>
                </SpotlightCard>

                {idx < tiers.length - 1 && (
                  <FlowConnectorSVG highlighted={Boolean(selectedNode)} />
                )}
              </div>
            )
          })}
        </div>

        <div className="arch-trace-bar">
          <span>
            <strong style={{ color: 'var(--accent)' }}>ACTIVE TRACE:</strong>{' '}
            {activeInfo.trace}
          </span>
          <span style={{ color: 'var(--text-muted)' }}>
            {selectedNode ? `Selected: ${selectedNode}` : '3-Tier Live Flow'}
          </span>
        </div>
      </div>
    </section>
  )
}
