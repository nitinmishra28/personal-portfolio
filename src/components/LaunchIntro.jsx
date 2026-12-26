import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

export default function LaunchIntro({ onComplete }) {
  const shouldReduceMotion = useReducedMotion()
  const [count, setCount] = useState(0)
  const [visible, setVisible] = useState(() => !shouldReduceMotion)

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false)
      onComplete?.()
      return
    }

    const duration = 720
    const start = performance.now()
    let rafId

    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.round(eased * 100))
      if (p < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          setVisible(false)
          onComplete?.()
        }, 120)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [shouldReduceMotion, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="launch-intro"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          aria-hidden="true"
        >
          <div className="launch-intro-inner">
            <motion.div
              className="launch-brand"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              NM<span className="launch-dot">.</span>
            </motion.div>

            <div className="launch-progress-meta">
              <span className="launch-status">INITIALIZING SYSTEMS</span>
              <span className="launch-counter">
                {String(count).padStart(2, '0')}%
              </span>
            </div>

            <div className="launch-bar-track">
              <div
                className="launch-bar-fill"
                style={{ transform: `scaleX(${count / 100})` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
