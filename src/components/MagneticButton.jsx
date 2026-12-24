import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/**
 * Reusable magnetic wrapper that subtly pulls toward the pointer on hover
 * and springs back to rest on leave. Only animates GPU-composited transform.
 */
export default function MagneticButton({
  children,
  as = 'button',
  className = '',
  strength = 0.25,
  ...props
}) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springX = useSpring(x, { stiffness: 350, damping: 24, mass: 0.5 })
  const springY = useSpring(y, { stiffness: 350, damping: 24, mass: 0.5 })

  const handleMouseMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const offsetX = e.clientX - (rect.left + rect.width / 2)
    const offsetY = e.clientY - (rect.top + rect.height / 2)
    x.set(offsetX * strength)
    y.set(offsetY * strength)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const Component = as === 'a' ? motion.a : motion.button

  return (
    <Component
      ref={ref}
      className={`magnetic-btn ${className}`.trim()}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </Component>
  )
}
