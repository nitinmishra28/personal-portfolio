import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'

const metrics = [
  {
    label: 'LLM Token Cost / Scheduled Run',
    beforeLabel: 'Naive LLM-Every-Run (100%)',
    beforePct: 100,
    afterLabel: 'Dual-Path SQL + Drift (30%)',
    afterPct: 30,
    delta: '-70% Cost',
  },
  {
    label: 'Insight Refresh Latency',
    beforeLabel: 'Full Agent Re-gen (100%)',
    beforePct: 100,
    afterLabel: 'Validated Cache Path (35%)',
    afterPct: 35,
    delta: '-65% Latency',
  },
]

export default function CostLatencyChart() {
  return (
    <div className="proof-widget">
      <div className="proof-widget-head">
        <span className="proof-widget-title">
          <Zap size={13} /> Dual-Path Refresh Benchmark
        </span>
        <span className="trace-latency">Production Impact</span>
      </div>

      <div className="bench-list">
        {metrics.map((m) => (
          <div key={m.label} className="bench-item">
            <div className="bench-item-head">
              <span className="bench-label">{m.label}</span>
              <span className="bench-delta">{m.delta}</span>
            </div>

            <div className="bench-row">
              <span className="bench-bar-meta">{m.beforeLabel}</span>
              <div className="bench-track">
                <motion.div
                  className="bench-fill before"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: m.beforePct / 100 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>

            <div className="bench-row">
              <span className="bench-bar-meta highlight">{m.afterLabel}</span>
              <div className="bench-track">
                <motion.div
                  className="bench-fill after"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: m.afterPct / 100 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
