import { useRef } from 'react'
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useMotionValue,
  useAnimationFrame,
  useReducedMotion,
} from 'framer-motion'

const items = [
  'FASTAPI MICROSERVICES',
  'MULTI-TENANT RAG',
  'REDIS CACHING',
  'AWS ECS CI/CD',
  'MICROSOFT MSAL SSO',
  '99.9% UPTIME',
  'HINDSIGHT AGENT MEMORY',
  'SQLGLOT TEXT-TO-SQL',
]

export default function VelocityMarquee() {
  const shouldReduceMotion = useReducedMotion()
  const baseX = useMotionValue(0)
  const directionFactor = useRef(1)

  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  })
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3.5], {
    clamp: false,
  })

  // Wrap seamlessly between 0% and -50% (since two identical groups are rendered)
  const x = useTransform(baseX, (v) => {
    const wrapped = ((v % 50) + 50) % 50 - 50
    return `${wrapped}%`
  })

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion) return
    const vel = velocityFactor.get()
    if (vel < -0.05) {
      directionFactor.current = -1
    } else if (vel > 0.05) {
      directionFactor.current = 1
    }

    const baseSpeed = 2.4 // % per second
    let moveBy = directionFactor.current * baseSpeed * (delta / 1000)
    moveBy += directionFactor.current * Math.abs(vel) * 1.4 * (delta / 1000)
    baseX.set(baseX.get() - moveBy)
  })

  return (
    <div className="marquee-band" aria-label="Core engineering capabilities">
      <motion.div className="marquee-track" style={{ x }}>
        {[0, 1].map((dup) => (
          <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
            {items.map((label) => (
              <span key={`${dup}-${label}`} className="marquee-item">
                <span>{label}</span>
                <span className="marquee-dot" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
