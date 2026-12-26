import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowUpRight, CheckCircle2, AlertTriangle } from 'lucide-react'

export default function CaseStudyDrawer({ study, onClose }) {
  useEffect(() => {
    if (!study) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [study, onClose])

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          className="drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <motion.aside
            className="drawer-panel"
            role="dialog"
            aria-modal="true"
            aria-label={`${study.title} Case Study`}
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-header">
              <div>
                <div className="drawer-eyebrow">{study.category}</div>
                <h3 className="drawer-title">{study.title}</h3>
              </div>
              <button
                type="button"
                className="drawer-close"
                onClick={onClose}
                aria-label="Close case study drawer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="drawer-body">
              <div className="drawer-metrics-grid">
                {study.outcomes.map((o) => (
                  <div key={o.label} className="drawer-metric-box">
                    <div className="drawer-metric-val">{o.val}</div>
                    <div className="drawer-metric-lbl">{o.label}</div>
                  </div>
                ))}
              </div>

              <div className="drawer-section">
                <h4 className="drawer-section-title">01 · Problem &amp; Constraints</h4>
                <p className="drawer-text">{study.problem}</p>
              </div>

              <div className="drawer-section">
                <h4 className="drawer-section-title">02 · Key Architecture Decisions</h4>
                <ul className="drawer-list">
                  {study.decisions.map((d) => (
                    <li key={d} className="drawer-list-item">
                      <CheckCircle2 size={14} className="drawer-list-icon ok" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="drawer-section">
                <h4 className="drawer-section-title">03 · What Failed &amp; Trade-Offs</h4>
                <ul className="drawer-list">
                  {study.tradeoffs.map((t) => (
                    <li key={t} className="drawer-list-item">
                      <AlertTriangle size={14} className="drawer-list-icon warn" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="drawer-footer-cta">
                <a
                  href="#contact"
                  className="btn btn-primary"
                  onClick={onClose}
                >
                  Discuss this architecture <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
