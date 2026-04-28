import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef, useCallback, useEffect, useState } from 'react'
import * as THREE from 'three'
import useScrollProgress from './useScrollProgress.js'

/* ═══════════════════════════════════════════
   CONSTANTS
   ═══════════════════════════════════════════ */

const PARTICLE_COUNT = 420
const SPHERE_COUNT = 5
const SIDE_ELEMENT_COUNT = 6

// Theme-aware color palettes
const PALETTE = {
  light: {
    spheres: [
      new THREE.Color('#f59e0b'),  // amber
      new THREE.Color('#f472b6'),  // pink
      new THREE.Color('#fb923c'),  // orange
      new THREE.Color('#fbbf24'),  // gold
      new THREE.Color('#e879f9'),  // fuchsia
    ],
    particles: new THREE.Color('#d6d3d1'),
    grid: new THREE.Color('#e7e5e4'),
    sideElements: new THREE.Color('#fbbf24'),
    fog: new THREE.Color('#faf8f6'),
  },
  dark: {
    spheres: [
      new THREE.Color('#f59e0b'),  // amber
      new THREE.Color('#ea580c'),  // orange-dark
      new THREE.Color('#fb923c'),  // orange
      new THREE.Color('#f97316'),  // amber-mid
      new THREE.Color('#fbbf24'),  // gold
    ],
    particles: new THREE.Color('#57534e'),
    grid: new THREE.Color('#fb923c'),
    sideElements: new THREE.Color('#ea580c'),
    fog: new THREE.Color('#07050a'),
  },
}

/* ═══════════════════════════════════════════
   FLOATING GRADIENT SPHERES
   ═══════════════════════════════════════════ */

function GradientSphere({ position, radius, color, speed, parallaxFactor, scrollProgress, mouseRef }) {
  const meshRef = useRef()
  const initialPos = useRef(new THREE.Vector3(...position))
  const phaseOffset = useRef(Math.random() * Math.PI * 2)

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime
    const scroll = scrollProgress.current

    // Floating idle animation
    const floatY = Math.sin(t * speed + phaseOffset.current) * 0.4
    const floatX = Math.cos(t * speed * 0.7 + phaseOffset.current) * 0.2

    // Scroll-based parallax — different layers move at different speeds
    const scrollOffset = scroll * parallaxFactor * 8

    // Subtle mouse reactivity
    const mx = (mouseRef.current?.x || 0) * 0.3 * parallaxFactor
    const my = (mouseRef.current?.y || 0) * 0.2 * parallaxFactor

    meshRef.current.position.set(
      initialPos.current.x + floatX + mx,
      initialPos.current.y + floatY - scrollOffset,
      initialPos.current.z
    )

    // Subtle breathing scale
    meshRef.current.scale.setScalar(1 + Math.sin(t * speed * 0.5) * 0.06)
  })

  return (
    <mesh ref={meshRef} position={position}>
      <icosahedronGeometry args={[radius, 1]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.12}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

/* ═══════════════════════════════════════════
   PARTICLE FIELD (Stars / Dots)
   ═══════════════════════════════════════════ */

function ParticleField({ color, scrollProgress, mouseRef, parallaxFactor = 0.5 }) {
  const pointsRef = useRef()

  const { positions, sizes, speeds } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3)
    const sz = new Float32Array(PARTICLE_COUNT)
    const sp = new Float32Array(PARTICLE_COUNT)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30      // x spread
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30  // y spread
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20  // z depth
      sz[i] = Math.random() * 0.03 + 0.01
      sp[i] = Math.random() * 0.5 + 0.2
    }
    return { positions: pos, sizes: sz, speeds: sp }
  }, [])

  const initialPositions = useRef(new Float32Array(positions))

  useFrame((state) => {
    if (!pointsRef.current) return
    const t = state.clock.elapsedTime
    const scroll = scrollProgress.current
    const geo = pointsRef.current.geometry
    const posAttr = geo.attributes.position

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const ix = i * 3
      const baseX = initialPositions.current[ix]
      const baseY = initialPositions.current[ix + 1]
      const baseZ = initialPositions.current[ix + 2]

      // Subtle twinkle / drift
      const drift = Math.sin(t * speeds[i] + i) * 0.05

      // Scroll parallax — particles spread across Z, so they move at different rates
      const depthFactor = (baseZ + 10) / 20 // normalize 0-1
      const scrollY = scroll * parallaxFactor * 6 * depthFactor

      posAttr.array[ix] = baseX + drift
      posAttr.array[ix + 1] = baseY - scrollY + Math.sin(t * speeds[i] * 0.3) * 0.02
      posAttr.array[ix + 2] = baseZ
    }

    posAttr.needsUpdate = true

    // Subtle mouse parallax on the entire point cloud
    const mx = (mouseRef.current?.x || 0) * 0.15
    const my = (mouseRef.current?.y || 0) * 0.1
    pointsRef.current.rotation.y = mx * 0.05
    pointsRef.current.rotation.x = my * 0.05
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={PARTICLE_COUNT}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
          count={PARTICLE_COUNT}
        />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.04}
        transparent
        opacity={0.45}
        depthWrite={false}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/* ═══════════════════════════════════════════
   GRID PLANE (Matches existing grid-floor)
   ═══════════════════════════════════════════ */

function GridPlane({ color, scrollProgress, isDark }) {
  const meshRef = useRef()

  useFrame(() => {
    if (!meshRef.current) return
    const scroll = scrollProgress.current

    // Grid recedes as you scroll — subtle Z shift
    meshRef.current.position.y = -4 + scroll * 1.5
    meshRef.current.material.opacity = isDark
      ? Math.max(0.06, 0.12 - scroll * 0.1)
      : Math.max(0.02, 0.04 - scroll * 0.03)
  })

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -4, 0]}>
      <planeGeometry args={[50, 50, 40, 40]} />
      <meshBasicMaterial
        color={color}
        wireframe
        transparent
        opacity={isDark ? 0.1 : 0.03}
        depthWrite={false}
      />
    </mesh>
  )
}

/* ═══════════════════════════════════════════
   SIDE REVERSE PARALLAX ELEMENTS
   ═══════════════════════════════════════════ */

function SideElements({ color, scrollProgress, mouseRef, isDark }) {
  const groupRef = useRef()

  // Generate positions for side floating elements
  const elements = useMemo(() => {
    const els = []
    for (let i = 0; i < SIDE_ELEMENT_COUNT; i++) {
      const side = i % 2 === 0 ? -1 : 1 // alternate left/right
      els.push({
        position: [
          side * (8 + Math.random() * 4),   // far left or right
          (Math.random() - 0.5) * 16,        // spread vertically
          -3 - Math.random() * 8,            // depth
        ],
        scale: 0.15 + Math.random() * 0.3,
        speed: 0.3 + Math.random() * 0.4,
        rotSpeed: 0.1 + Math.random() * 0.2,
        side,
        shape: Math.random() > 0.5 ? 'octahedron' : 'tetrahedron',
      })
    }
    return els
  }, [])

  return (
    <group ref={groupRef}>
      {elements.map((el, i) => (
        <SideElement
          key={i}
          {...el}
          color={color}
          scrollProgress={scrollProgress}
          mouseRef={mouseRef}
          isDark={isDark}
          index={i}
        />
      ))}
    </group>
  )
}

function SideElement({ position, scale, speed, rotSpeed, side, shape, color, scrollProgress, mouseRef, isDark, index }) {
  const meshRef = useRef()
  const initialPos = useRef(new THREE.Vector3(...position))

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime
    const scroll = scrollProgress.current

    // ★ REVERSE PARALLAX — moves opposite to scroll direction
    const reverseOffset = scroll * side * 3.5

    // Floating idle
    const floatY = Math.sin(t * speed + index * 1.5) * 0.5
    const floatX = Math.cos(t * speed * 0.6 + index) * 0.15

    meshRef.current.position.set(
      initialPos.current.x + floatX,
      initialPos.current.y + floatY + reverseOffset,
      initialPos.current.z
    )

    // Slow rotation
    meshRef.current.rotation.x += rotSpeed * 0.003
    meshRef.current.rotation.y += rotSpeed * 0.005
    meshRef.current.rotation.z += rotSpeed * 0.002
  })

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      {shape === 'octahedron' ? (
        <octahedronGeometry args={[1, 0]} />
      ) : (
        <tetrahedronGeometry args={[1, 0]} />
      )}
      <meshBasicMaterial
        color={color}
        transparent
        opacity={isDark ? 0.08 : 0.04}
        depthWrite={false}
        wireframe
      />
    </mesh>
  )
}

/* ═══════════════════════════════════════════
   CAMERA CONTROLLER
   ═══════════════════════════════════════════ */

function CameraController({ scrollProgress, mouseRef, reduceMotion }) {
  const { camera } = useThree()
  const initialZ = useRef(camera.position.z)

  useFrame(() => {
    if (reduceMotion) return
    const scroll = scrollProgress.current
    const mx = mouseRef.current?.x || 0
    const my = mouseRef.current?.y || 0

    // Scroll pushes camera forward (depth entry effect)
    const targetZ = initialZ.current - scroll * 2.5

    // Mouse subtly rotates the scene view
    const targetRotY = mx * 0.015
    const targetRotX = my * 0.01

    // Smooth lerp for all camera movement
    camera.position.z += (targetZ - camera.position.z) * 0.04
    camera.rotation.y += (targetRotY - camera.rotation.y) * 0.03
    camera.rotation.x += (targetRotX - camera.rotation.x) * 0.03
  })

  return null
}

/* ═══════════════════════════════════════════
   PROJECT SECTION DEPTH ENHANCER
   ═══════════════════════════════════════════ */

function ProjectDepthEffect({ scrollProgress, isDark }) {
  const groupRef = useRef()

  // Create subtle depth particles that appear around the projects scroll region
  const depthParticles = useMemo(() => {
    const pos = new Float32Array(60 * 3)
    for (let i = 0; i < 60; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16
      pos[i * 3 + 1] = -8 + (Math.random() - 0.5) * 8 // clustered in lower section
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6
    }
    return pos
  }, [])

  useFrame((state) => {
    if (!groupRef.current) return
    const scroll = scrollProgress.current
    const t = state.clock.elapsedTime

    // Project section is roughly 40-70% of page scroll
    const projectRegion = Math.max(0, Math.min(1, (scroll - 0.35) / 0.35))

    // Zoom-in depth emphasis when in project section
    groupRef.current.position.z = projectRegion * 2
    groupRef.current.scale.setScalar(1 + projectRegion * 0.15)

    // Fade in/out based on proximity to project section
    const opacity = Math.sin(projectRegion * Math.PI) * 0.3
    if (groupRef.current.children[0]) {
      groupRef.current.children[0].material.opacity = Math.max(0, opacity)
    }
  })

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[depthParticles, 3]}
            count={60}
          />
        </bufferGeometry>
        <pointsMaterial
          color={isDark ? '#a855f7' : '#f59e0b'}
          size={0.05}
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </group>
  )
}

/* ═══════════════════════════════════════════
   MAIN SCENE (assembles all layers)
   ═══════════════════════════════════════════ */

function Scene({ isDark, reduceMotion }) {
  const scrollData = useScrollProgress()
  const scrollRef = useRef(0)
  const mouseRef = useRef({ x: 0, y: 0 })

  // Keep scroll in a ref for useFrame access (no re-renders)
  useEffect(() => {
    const update = () => {
      const y = window.scrollY || window.pageYOffset
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      scrollRef.current = docHeight > 0 ? y / docHeight : 0
    }
    const onScroll = () => requestAnimationFrame(update)
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mouse tracking via ref (no re-renders)
  useEffect(() => {
    const onMove = (e) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      }
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const palette = isDark ? PALETTE.dark : PALETTE.light

  // Generate sphere configs
  const sphereConfigs = useMemo(() => [
    { pos: [-5, 3, -8],   radius: 1.8, speed: 0.3, parallax: 0.3 },  // background — slow
    { pos: [6, -2, -10],  radius: 2.2, speed: 0.25, parallax: 0.2 }, // deep background — very slow
    { pos: [-3, -4, -5],  radius: 1.2, speed: 0.45, parallax: 0.6 }, // mid-layer — medium
    { pos: [4, 5, -3],    radius: 0.9, speed: 0.55, parallax: 0.8 }, // foreground — faster
    { pos: [0, -1, -12],  radius: 2.8, speed: 0.2, parallax: 0.15 }, // very deep — slowest
  ], [])

  if (reduceMotion) return null

  return (
    <>
      <CameraController scrollProgress={scrollRef} mouseRef={mouseRef} reduceMotion={reduceMotion} />

      {/* Layer 1: Deep background spheres (slow parallax) */}
      {sphereConfigs.map((cfg, i) => (
        <GradientSphere
          key={`sphere-${i}`}
          position={cfg.pos}
          radius={cfg.radius}
          color={palette.spheres[i]}
          speed={cfg.speed}
          parallaxFactor={cfg.parallax}
          scrollProgress={scrollRef}
          mouseRef={mouseRef}
        />
      ))}

      {/* Layer 2: Particle field */}
      <ParticleField
        color={palette.particles}
        scrollProgress={scrollRef}
        mouseRef={mouseRef}
        parallaxFactor={0.5}
      />

      {/* Layer 3: Grid plane */}
      <GridPlane
        color={palette.grid}
        scrollProgress={scrollRef}
        isDark={isDark}
      />

      {/* Layer 4: Side reverse parallax elements */}
      <SideElements
        color={palette.sideElements}
        scrollProgress={scrollRef}
        mouseRef={mouseRef}
        isDark={isDark}
      />

      {/* Layer 5: Project section depth enhancement */}
      <ProjectDepthEffect
        scrollProgress={scrollRef}
        isDark={isDark}
      />
    </>
  )
}

/* ═══════════════════════════════════════════
   EXPORTED COMPONENT — Canvas wrapper
   ═══════════════════════════════════════════ */

/**
 * ThreeBackground — fixed full-viewport Canvas that sits behind all content.
 * Renders the 3D parallax scene synced to page scroll.
 *
 * Props:
 *   isDark       — current theme
 *   reduceMotion — from useReducedMotion()
 */
export default function ThreeBackground({ isDark, reduceMotion }) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check, { passive: true })
    return () => window.removeEventListener('resize', check)
  }, [])

  // Disable on mobile for performance
  if (isMobile || reduceMotion) return null

  return (
    <div
      className="three-bg-canvas"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -25,
        pointerEvents: 'none',
        willChange: 'transform',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 12], fov: 55, near: 0.1, far: 100 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false,
          depth: false,
        }}
        style={{ background: 'transparent' }}
        frameloop="always"
      >
        <Scene isDark={isDark} reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  )
}
