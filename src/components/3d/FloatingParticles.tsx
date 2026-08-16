import { Float } from '@react-three/drei'
import { useMemo } from 'react'

export function FloatingParticles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 48 }, (_, index) => ({
        position: [
          (Math.sin(index * 1.7) * 3.2) / 1.5,
          Math.cos(index * 1.3) * 2.5,
          Math.sin(index * 1.1) * 2.8,
        ] as [number, number, number],
        scale: 0.03 + (index % 6) * 0.014,
        speed: 0.8 + (index % 7) * 0.24,
      })),
    [],
  )

  return (
    <group>
      {particles.map((particle, index) => (
        <Float key={index} speed={particle.speed} position={particle.position} rotationIntensity={0.7} floatIntensity={1.1}>
          <mesh scale={particle.scale}>
            <sphereGeometry args={[1, 14, 14]} />
            <meshStandardMaterial color="#e8eefc" transparent opacity={0.8} />
          </mesh>
        </Float>
      ))}
    </group>
  )
}
