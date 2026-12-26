import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

export default function PrecisionCursor() {
  const shouldReduceMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [hoveringInteractive, setHoveringInteractive] = useState(false)
  const [visible, setVisible] = useState(false)

  const rawX = useMotionValue(-100)
  const rawY = useMotionValue(-100)
  const ringX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.45 })
  const ringY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.45 })

  useEffect(() => {
    if (shouldReduceMotion) return
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => setEnabled(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [shouldReduceMotion])

  useEffect(() => {
    if (!enabled) return

    const onMove = (e) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target
      const isInteractive = Boolean(
        target?.closest?.('a, button, input, textarea, [role="tab"], .bp-node')
      )
      setHoveringInteractive(isInteractive)
    }

    const onLeave = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled, visible, rawX, rawY])

  if (!enabled) return null

  return (
    <div className="precision-cursor-layer" aria-hidden="true">
      <motion.div
        className="precision-cursor-dot"
        style={{ x: rawX, y: rawY, opacity: visible ? 1 : 0 }}
        animate={{ scale: hoveringInteractive ? 0.4 : 1 }}
        transition={{ duration: 0.14 }}
      />
      <motion.div
        className="precision-cursor-ring"
        style={{ x: ringX, y: ringY, opacity: visible ? 1 : 0 }}
        animate={{
          scale: hoveringInteractive ? 1.55 : 1,
          borderColor: hoveringInteractive
            ? 'rgba(255, 85, 0, 0.85)'
            : 'rgba(17, 17, 17, 0.32)',
          backgroundColor: hoveringInteractive
            ? 'rgba(255, 85, 0, 0.08)'
            : 'rgba(255, 85, 0, 0)',
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      />
    </div>
  )
}
