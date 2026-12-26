import { useRef, useState } from 'react'

/**
 * 21st.dev-inspired pointer-tracking spotlight card for editorial light surfaces.
 * Uses GPU-friendly CSS custom properties for cursor coordinates.
 */
export default function SpotlightCard({
  children,
  className = '',
  as = 'div',
  spotlightColor = 'rgba(255, 85, 0, 0.085)',
  ...props
}) {
  const ref = useRef(null)
  const [coords, setCoords] = useState({ x: -200, y: -200, active: false })

  const handleMouseMove = (e) => {
    if (window.matchMedia('(hover: none)').matches) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    })
  }

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }))
  }

  const Tag = as

  return (
    <Tag
      ref={ref}
      className={`spotlight-card ${className}`.trim()}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <span
        className="spotlight-glow"
        aria-hidden="true"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      {children}
    </Tag>
  )
}
