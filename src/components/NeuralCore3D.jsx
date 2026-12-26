import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useReducedMotion } from 'framer-motion'

/**
 * Interactive real-time Three.js 3D wireframe core + orbital rings + pulsing nodes.
 * Physically morphs speed, tilt, and shell spread based on activeMode (0, 1, 2).
 */
export default function NeuralCore3D({ activeMode = 0, height = 175 }) {
  const containerRef = useRef(null)
  const modeRef = useRef(activeMode)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    modeRef.current = activeMode
  }, [activeMode])

  useEffect(() => {
    const container = containerRef.current
    if (!container || shouldReduceMotion) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    const width = container.clientWidth || 380
    const h = container.clientHeight || height
    renderer.setSize(width, h)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, width / h, 0.1, 100)
    camera.position.z = 5.4

    const root = new THREE.Group()
    scene.add(root)

    // 1. Inner geodesic wireframe sphere (dark charcoal ink)
    const icoGeo = new THREE.IcosahedronGeometry(1.18, 1)
    const wireGeo = new THREE.WireframeGeometry(icoGeo)
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x111111,
      transparent: true,
      opacity: 0.42,
    })
    const wireframe = new THREE.LineSegments(wireGeo, wireMat)
    root.add(wireframe)

    // 2. Crisp glowing orange vertex nodes (#FF5500)
    const pointsMat = new THREE.PointsMaterial({
      color: 0xff5500,
      size: 0.14,
      transparent: true,
      opacity: 0.95,
    })
    const vertexNodes = new THREE.Points(icoGeo, pointsMat)
    root.add(vertexNodes)

    // 3. Inner solid subtle core (warm translucent tint)
    const coreGeo = new THREE.IcosahedronGeometry(0.62, 2)
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xff5500,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    })
    const innerCore = new THREE.Mesh(coreGeo, coreMat)
    root.add(innerCore)

    // 4. Dual orbital rings
    const ringGeo1 = new THREE.TorusGeometry(1.75, 0.012, 12, 96)
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xff5500,
      transparent: true,
      opacity: 0.55,
    })
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1)
    ring1.rotation.x = Math.PI * 0.38
    root.add(ring1)

    const ringGeo2 = new THREE.TorusGeometry(2.1, 0.008, 12, 96)
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x111111,
      transparent: true,
      opacity: 0.22,
    })
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2)
    ring2.rotation.x = -Math.PI * 0.32
    ring2.rotation.y = Math.PI * 0.22
    root.add(ring2)

    // 5. Outer ambient data particle cloud
    const particleCount = 120
    const pPositions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const r = 1.65 + Math.random() * 1.45
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pPositions[i * 3 + 2] = r * Math.cos(phi)
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3))
    const pMat = new THREE.PointsMaterial({
      color: 0x3f3f46,
      size: 0.055,
      transparent: true,
      opacity: 0.65,
    })
    const cloud = new THREE.Points(pGeo, pMat)
    root.add(cloud)

    // Mouse parallax tracking
    const targetMouse = { x: 0, y: 0 }
    const smoothMouse = { x: 0, y: 0 }

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect()
      targetMouse.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1
      targetMouse.y = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1)
    }

    container.addEventListener('pointermove', onPointerMove, { passive: true })

    // Resize observer
    const ro = new ResizeObserver(() => {
      const w = container.clientWidth || 1
      const nh = container.clientHeight || 1
      camera.aspect = w / nh
      camera.updateProjectionMatrix()
      renderer.setSize(w, nh)
    })
    ro.observe(container)

    // Pause when scrolled out of view
    let isVisible = true
    let rafId = 0
    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry?.isIntersecting ?? true
      if (isVisible && !rafId) {
        rafId = requestAnimationFrame(animate)
      } else if (!isVisible && rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
      }
    })
    io.observe(container)

    let currentScale = 1
    let currentSpeed = 0.006
    const clock = new THREE.Clock()

    const animate = () => {
      const t = clock.getElapsedTime()
      const mode = modeRef.current

      // Smoothly morph geometry feel by mode
      const targetScale = mode === 0 ? 1.0 : mode === 1 ? 1.12 : 0.94
      const targetSpeed = mode === 0 ? 0.006 : mode === 1 ? 0.011 : 0.0045
      currentScale += (targetScale - currentScale) * 0.06
      currentSpeed += (targetSpeed - currentSpeed) * 0.06

      smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.07
      smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.07

      wireframe.rotation.y += currentSpeed
      wireframe.rotation.x += currentSpeed * 0.45
      vertexNodes.rotation.copy(wireframe.rotation)

      innerCore.rotation.y -= currentSpeed * 1.6
      innerCore.rotation.z += currentSpeed * 0.8
      const pulse = 1 + Math.sin(t * 2.4) * 0.08
      innerCore.scale.setScalar(pulse)

      ring1.rotation.z += currentSpeed * 0.9
      ring2.rotation.z -= currentSpeed * 0.65
      cloud.rotation.y += currentSpeed * 0.25

      root.scale.setScalar(currentScale)
      root.rotation.y = smoothMouse.x * 0.35 + (mode === 1 ? 0.55 : mode === 2 ? -0.45 : 0)
      root.rotation.x = -smoothMouse.y * 0.25

      renderer.render(scene, camera)
      rafId = isVisible && !document.hidden ? requestAnimationFrame(animate) : 0
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      ro.disconnect()
      io.disconnect()
      container.removeEventListener('pointermove', onPointerMove)
      icoGeo.dispose()
      wireGeo.dispose()
      wireMat.dispose()
      pointsMat.dispose()
      coreGeo.dispose()
      coreMat.dispose()
      ringGeo1.dispose()
      ringMat1.dispose()
      ringGeo2.dispose()
      ringMat2.dispose()
      pGeo.dispose()
      pMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [height, shouldReduceMotion])

  if (shouldReduceMotion) return null

  return (
    <div
      ref={containerRef}
      className="neural-core-3d"
      style={{ height: `${height}px` }}
      aria-label="Interactive 3D system core"
    />
  )
}
