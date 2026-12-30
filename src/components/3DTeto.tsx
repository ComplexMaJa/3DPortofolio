import { Component, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode, memo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Html, useGLTF } from '@react-three/drei'
import { Box3, MathUtils, Mesh, Vector3, type Group, type Object3D, type WebGLRenderer } from 'three'

import { TETOCAT_MODEL_URL, DRACO_DECODER_PATH } from '../constants/models'

type FrameState = {
  viewport: {
    height: number
  }
}

function LoadingOverlay() {
  return (
    <Html center position={[0, -0.95, 0]}>
      <div className="animate-pulse whitespace-nowrap rounded-full bg-surface/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-primary/70 backdrop-blur-sm transition-opacity duration-500">
        Loading 3D preview…
      </div>
    </Html>
  )
}

const TetocatAvatar = memo(function TetocatAvatar() {
  const group = useRef<Group>(null)
  const pointer = useRef({ x: 0, y: 0 })

  // Enable Draco decompression for smaller .glb files (if the model
  // was re-exported with Draco).  The `true` flag already enables it
  // but passing the decoder path is more explicit and reliable.
  const { scene } = useGLTF(TETOCAT_MODEL_URL, DRACO_DECODER_PATH)
  const cloned = useMemo(() => scene.clone(true), [scene])

  const modelHeight = useMemo(() => {
    const box = new Box3().setFromObject(cloned)
    const size = new Vector3()
    box.getSize(size)
    return size.y || 1
  }, [cloned])

  useLayoutEffect(() => {
    cloned.traverse((child: Object3D) => {
      if (child instanceof Mesh) {
        child.castShadow = true
        child.receiveShadow = true
      }
    })
  }, [cloned])

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      pointer.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: (event.clientY / window.innerHeight) * 2 - 1,
      }
    }

    window.addEventListener('pointermove', handlePointerMove)
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [])

  useFrame((state: FrameState) => {
    if (!group.current) return
    const targetX = MathUtils.clamp(pointer.current.x, -1, 1)
    const targetY = MathUtils.clamp(pointer.current.y, -1, 1)

    const targetRotY = targetX * 0.5
    const targetRotX = -targetY * 0.5 + 0.15
    const targetPosX = targetX * 0.08
    const targetPosY = -0.7 + targetY * 0.08

    const currentRotY = group.current.rotation.y
    const currentRotX = group.current.rotation.x
    const currentPosX = group.current.position.x
    const currentPosY = group.current.position.y

    // Skip matrix updates when pointer lerp is already settled
    const isSettled =
      Math.abs(targetRotY - currentRotY) < 0.0001 &&
      Math.abs(targetRotX - currentRotX) < 0.0001 &&
      Math.abs(targetPosX - currentPosX) < 0.0001 &&
      Math.abs(targetPosY - currentPosY) < 0.0001

    if (isSettled) return

    const available = state.viewport.height * 0.8
    const desiredScale = MathUtils.clamp(available / modelHeight, 0.55, 1.0)
    const nextScale = MathUtils.lerp(group.current.scale.x, desiredScale, 0.08)
    group.current.scale.setScalar(nextScale)

    group.current.rotation.y = MathUtils.lerp(currentRotY, targetRotY, 0.08)
    group.current.rotation.x = MathUtils.lerp(currentRotX, targetRotX, 0.08)

    group.current.position.x = MathUtils.lerp(currentPosX, targetPosX, 0.08)
    group.current.position.y = MathUtils.lerp(currentPosY, targetPosY, 0.08)
  })

  return (
    <group ref={group} position={[0.2, -0.4, 0]}>
      <primitive object={cloned} dispose={null} />
    </group>
  )
})

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 6]} intensity={1.2} />
      <spotLight position={[-4, 5, 2]} intensity={0.9} angle={0.55} penumbra={0.4} />
      <ContactShadows position={[0, -0.55, 0]} opacity={0.35} scale={4.5} blur={2.8} far={3} />
      <Environment preset="city" />
    </>
  )
}

function ErrorOverlay({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-surface/60 text-center text-sm text-primary/70">
      <span>3D preview offline.</span>
      <button
        className="px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary/80 transition hover:text-primary"
        onClick={onRetry}
        type="button"
      >
        Retry
      </button>
    </div>
  )
}

class PreviewErrorBoundary extends Component<{ onReset: () => void; children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  override componentDidCatch(error: unknown) {
    console.error('3D preview failed to load', error)
  }

  private handleRetry = () => {
    this.setState({ hasError: false })
    this.props.onReset()
  }

  override render() {
    if (this.state.hasError) {
      return <ErrorOverlay onRetry={this.handleRetry} />
    }

    return this.props.children
  }
}

function TetocatShowcase() {
  const [attempt, setAttempt] = useState(0)
  const containerRef = useRef<HTMLElement>(null)
  const glRef = useRef<WebGLRenderer | null>(null)
  const contextLostHandlerRef = useRef<((event: Event) => void) | null>(null)
  const [isInView, setIsInView] = useState(true)

  const handleRetry = useCallback(() => {
    setAttempt((value) => value + 1)
  }, [])

  const detachContextLostHandler = useCallback(() => {
    const gl = glRef.current
    const handler = contextLostHandlerRef.current
    if (gl && handler) {
      gl.domElement.removeEventListener('webglcontextlost', handler)
    }
    contextLostHandlerRef.current = null
  }, [])

  const handleCreated = useCallback(
    ({ gl }: { gl: WebGLRenderer }) => {
      glRef.current = gl
      gl.setClearColor('#000000', 0)

      detachContextLostHandler()

      const handleContextLost = (event: Event) => {
        event.preventDefault()
        detachContextLostHandler()
      }
      contextLostHandlerRef.current = handleContextLost
      gl.domElement.addEventListener('webglcontextlost', handleContextLost)
    },
    [detachContextLostHandler]
  )

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },
      { threshold: 0.05 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Clean teardown on unmount / route leave. Intentionally skip geometry/material
  // disposal: `useGLTF` assets live in the shared drei cache and must survive so
  // returning to `/` can remount without re-parsing (and without disposing shared
  // resources still referenced by the cache). R3F disposes its own render targets /
  // renderer state on unmount; detaching the listener avoids stray context-loss logs.
  useEffect(() => {
    return () => {
      detachContextLostHandler()
      glRef.current = null
    }
  }, [detachContextLostHandler])

  return (
    <section
      ref={containerRef}
      className="pointer-events-none absolute right-0 top-1/2 z-0 -translate-y-1/2"
      aria-hidden
    >
      <PreviewErrorBoundary onReset={handleRetry} key={attempt}>
        <div className="relative h-[min(80vh,700px)] w-[min(48vw,600px)] min-w-[280px]">
          <Canvas
            frameloop={isInView ? 'always' : 'never'}
            className="pointer-events-none absolute inset-0 h-full w-full"
            camera={{ position: [0.1, 0.95, 4.2], fov: 50 }}
            dpr={[1, 1.5]}
            shadows
            onCreated={handleCreated}
          >
            <Suspense fallback={<LoadingOverlay />}>
              <TetocatAvatar />
              <SceneLights />
            </Suspense>
          </Canvas>

          <div className="pointer-events-none absolute bottom-6 right-4 flex flex-col items-end gap-2 text-[0.6rem] uppercase tracking-[0.25em] text-primary/60">
            <span className="text-primary/80">TetoTetoTeto &amp; 3D Web</span>
            <span className="text-primary/50">Craft · Integrate · Iterate · 2026</span>
          </div>
        </div>
      </PreviewErrorBoundary>
    </section>
  )
}

export default TetocatShowcase
