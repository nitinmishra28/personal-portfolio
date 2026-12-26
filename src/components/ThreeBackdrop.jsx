import { Component, Suspense, lazy } from 'react'
import { useReducedMotion } from 'framer-motion'

const DotMatrixBackground = lazy(() =>
  import('@designcodeio/threeui/components/DotMatrixBackground').then((m) => ({
    default: m.DotMatrixBackground,
  }))
)

const PredictiveArcCanvas = lazy(() =>
  import('@designcodeio/threeui/components/PredictiveArcCanvas').then((m) => ({
    default: m.PredictiveArcCanvas,
  }))
)

const TopoField = lazy(() =>
  import('@designcodeio/threeui/components/TopoField').then((m) => ({
    default: m.TopoField,
  }))
)

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) return null
    return this.props.children
  }
}

export function HeroThreeBackdrop() {
  const shouldReduceMotion = useReducedMotion()
  if (shouldReduceMotion) return null

  return (
    <CanvasErrorBoundary>
      <Suspense fallback={null}>
        <div className="threeui-hero-layer" aria-hidden="true">
          <DotMatrixBackground
            speed={0.75}
            gridScale={46}
            mouseAmount={0.05}
            pulseSpeed={0.55}
            radius={0.18}
            opacity={0.34}
            hue={-162}
          />
        </div>
      </Suspense>
    </CanvasErrorBoundary>
  )
}

export function SystemsThreeBackdrop() {
  const shouldReduceMotion = useReducedMotion()
  if (shouldReduceMotion) return null

  return (
    <CanvasErrorBoundary>
      <Suspense fallback={null}>
        <div className="threeui-systems-layer" aria-hidden="true">
          <PredictiveArcCanvas
            mode="light"
            hue={185}
            saturation={1.15}
            brightness={1.12}
            speed={0.75}
            spacing={7}
            dotSize={4}
            archHeight={0.52}
            thickness={0.9}
          />
        </div>
      </Suspense>
    </CanvasErrorBoundary>
  )
}

export function ContactThreeBackdrop() {
  const shouldReduceMotion = useReducedMotion()
  if (shouldReduceMotion) return null

  return (
    <CanvasErrorBoundary>
      <Suspense fallback={null}>
        <div className="threeui-contact-layer" aria-hidden="true">
          <TopoField
            mode="light"
            speed={0.55}
            length={1.1}
            density={0.9}
            opacity={0.42}
          />
        </div>
      </Suspense>
    </CanvasErrorBoundary>
  )
}
