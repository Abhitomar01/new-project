import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Box, Sphere, Torus, Cylinder, OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei'

function AnimatedBox({ position, color = '#0ea5e9', rotate = true }) {
  const meshRef = useRef()
  
  useFrame((state) => {
    if (rotate && meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.2
    }
  })

  return (
    <Box ref={meshRef} args={[1, 1, 1]} position={position}>
      <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
    </Box>
  )
}

function AnimatedSphere({ position, color = '#10b981', rotate = true }) {
  const meshRef = useRef()
  
  useFrame((state) => {
    if (rotate && meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.1
    }
  })

  return (
    <Sphere ref={meshRef} args={[0.5, 32, 32]} position={position}>
      <meshStandardMaterial color={color} metalness={0.7} roughness={0.3} />
    </Sphere>
  )
}

function AnimatedTorus({ position, color = '#f59e0b', rotate = true }) {
  const meshRef = useRef()
  
  useFrame((state) => {
    if (rotate && meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.4
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <Torus ref={meshRef} args={[0.4, 0.2, 16, 100]} position={position}>
      <meshStandardMaterial color={color} metalness={0.6} roughness={0.4} />
    </Torus>
  )
}

function AnimatedCylinder({ position, color = '#8b5cf6', rotate = true }) {
  const meshRef = useRef()
  
  useFrame((state) => {
    if (rotate && meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.5
      meshRef.current.position.y = position[1] + Math.cos(state.clock.elapsedTime * 2) * 0.1
    }
  })

  return (
    <Cylinder ref={meshRef} args={[0.4, 0.4, 1, 32]} position={position}>
      <meshStandardMaterial color={color} metalness={0.7} roughness={0.3} />
    </Cylinder>
  )
}

export function ProductModel({ type = 'box', color, position = [0, 0, 0], rotate = true, scale = 1 }) {
  const modelProps = { position, rotate, color }
  const scaledPosition = [position[0] * scale, position[1] * scale, position[2] * scale]

  switch (type) {
    case 'sphere':
      return <AnimatedSphere {...modelProps} position={scaledPosition} />
    case 'torus':
      return <AnimatedTorus {...modelProps} position={scaledPosition} />
    case 'cylinder':
      return <AnimatedCylinder {...modelProps} position={scaledPosition} />
    default:
      return <AnimatedBox {...modelProps} position={scaledPosition} />
  }
}

export function Scene3D({ children, controls = true, cameraPosition = [0, 0, 5] }) {
  return (
    <>
      <PerspectiveCamera makeDefault position={cameraPosition} fov={50} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} />
      {controls && <OrbitControls enableZoom={true} enablePan={false} />}
      <Environment preset="city" />
      {children}
    </>
  )
}
