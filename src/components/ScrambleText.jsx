import { useEffect, useState, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+#*'

export default function ScrambleText({ text, triggerOnHover = true, className = '' }) {
  const shouldReduceMotion = useReducedMotion()
  const [display, setDisplay] = useState(text)
  const intervalRef = useRef(null)

  const runScramble = () => {
    if (shouldReduceMotion) return
    if (intervalRef.current) clearInterval(intervalRef.current)

    let iteration = 0
    intervalRef.current = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ' || char === '—' || char === '·') return char
            if (index < iteration) return text[index]
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          })
          .join('')
      )
      iteration += 0.65
      if (iteration >= text.length) {
        setDisplay(text)
        clearInterval(intervalRef.current)
      }
    }, 24)
  }

  useEffect(() => {
    const t = setTimeout(runScramble, 550)
    return () => {
      clearTimeout(t)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text])

  return (
    <span
      className={className}
      onMouseEnter={triggerOnHover ? runScramble : undefined}
    >
      {display}
    </span>
  )
}
