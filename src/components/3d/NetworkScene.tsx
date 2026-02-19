import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars, Line } from '@react-three/drei'
import * as THREE from 'three'

interface NodeData {
  position: [number, number, number]
  color: string
  scale: number
}

function NetworkNode({ position, color, scale }: NodeData) {
  const meshRef = useRef<THREE.Mesh>(null)
  const glowRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    if (glowRef.current) {
      glowRef.current.scale.setScalar(
        1 + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.15
      )
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <group position={position}>
        <mesh ref={glowRef}>
          <sphereGeometry args={[scale * 1.8, 16, 16]} />
          <meshBasicMaterial color={color} transparent opacity={0.08} />
        </mesh>
        <mesh ref={meshRef}>
          <octahedronGeometry args={[scale, 0]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </group>
    </Float>
  )
}

function DataConnections({ nodes }: { nodes: NodeData[] }) {
  const linesRef = useRef<THREE.Group>(null)

  const connections = useMemo(() => {
    const conns: { start: THREE.Vector3; end: THREE.Vector3; color: string }[] = []
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = new THREE.Vector3(...nodes[i].position).distanceTo(
          new THREE.Vector3(...nodes[j].position)
        )
        if (dist < 5) {
          conns.push({
            start: new THREE.Vector3(...nodes[i].position),
            end: new THREE.Vector3(...nodes[j].position),
            color: nodes[i].color,
          })
        }
      }
    }
    return conns
  }, [nodes])

  useFrame((state) => {
    if (!linesRef.current) return
    linesRef.current.children.forEach((child, i) => {
      const material = (child as THREE.Line).material as THREE.LineBasicMaterial
      material.opacity = 0.15 + Math.sin(state.clock.elapsedTime * 1.5 + i) * 0.1
    })
  })

  return (
    <group ref={linesRef}>
      {connections.map((conn, i) => (
        <Line
          key={i}
          points={[conn.start.toArray(), conn.end.toArray()]}
          color={conn.color}
          transparent
          opacity={0.2}
          lineWidth={1}
        />
      ))}
    </group>
  )
}

function DataParticles() {
  const particlesRef = useRef<THREE.Points>(null)
  const count = 200

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return pos
  }, [])

  useFrame((state) => {
    if (!particlesRef.current) return
    particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02
    particlesRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.1
  })

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    return geo
  }, [positions])

  return (
    <points ref={particlesRef} geometry={geometry}>
      <pointsMaterial
        size={0.03}
        color="#3b82f6"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

function Scene() {
  const nodes: NodeData[] = useMemo(
    () => [
      { position: [0, 0, 0], color: '#3b82f6', scale: 0.4 },
      { position: [2.5, 1.5, -1], color: '#10b981', scale: 0.3 },
      { position: [-2, 1, -0.5], color: '#8b5cf6', scale: 0.25 },
      { position: [1.5, -1.5, 0.5], color: '#3b82f6', scale: 0.28 },
      { position: [-1.5, -1, 1], color: '#10b981', scale: 0.22 },
      { position: [3, -0.5, -1.5], color: '#8b5cf6', scale: 0.2 },
      { position: [-3, 0.5, 0], color: '#3b82f6', scale: 0.18 },
      { position: [0.5, 2.5, -0.5], color: '#10b981', scale: 0.15 },
      { position: [-1, -2.5, 0], color: '#3b82f6', scale: 0.2 },
    ],
    []
  )

  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.05
  })

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#3b82f6" />
      <pointLight position={[-10, -10, -10]} intensity={0.4} color="#10b981" />

      <group ref={groupRef}>
        {nodes.map((node, i) => (
          <NetworkNode key={i} {...node} />
        ))}
        <DataConnections nodes={nodes} />
      </group>

      <DataParticles />
      <Stars radius={50} depth={50} count={1000} factor={2} saturation={0} fade speed={1} />
    </>
  )
}

export default function NetworkScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
