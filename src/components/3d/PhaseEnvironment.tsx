import { Float, MeshDistortMaterial } from '@react-three/drei'
import { useMemo } from 'react'
import type { CyclePhase } from '../../types'

const phasePalette: Record<CyclePhase, [string, string, string]> = {
  MENSTRUAL: ['#9b2f42', '#f0bfd0', '#f7dbe6'],
  FOLLICULAR: ['#5bb189', '#daf7ee', '#e7fff1'],
  OVULATION: ['#f0b04b', '#fff1c6', '#fff8de'],
  LUTEAL: ['#7d6bc9', '#e5dcff', '#f0ecff'],
}

export function PhaseEnvironment({ phase }: { phase: CyclePhase }) {
  const [primary, secondary, halo] = useMemo(() => phasePalette[phase], [phase])

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]} receiveShadow>
        <circleGeometry args={[6.5, 64]} />
        <meshStandardMaterial color={secondary} transparent opacity={0.3} />
      </mesh>

      <Float speed={1.8} rotationIntensity={0.7} floatIntensity={0.9}>
        <mesh position={[0, 1.8, -2.1]}>
          <icosahedronGeometry args={[1.8, 1]} />
          <MeshDistortMaterial color={primary} transparent opacity={0.2} roughness={0.3} metalness={0.1} distort={0.45} speed={1.9} />
        </mesh>
      </Float>

      <mesh position={[0, 0.6, -0.8]}>
        <torusGeometry args={[2.8, 0.05, 16, 400]} />
        <meshStandardMaterial color={secondary} transparent opacity={0.8} emissive={halo} emissiveIntensity={0.35} />
      </mesh>
    </group>
  )
}
