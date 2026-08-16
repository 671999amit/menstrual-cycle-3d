import type { CyclePhase } from '../../types'

const phaseColors: Record<CyclePhase, string> = {
  MENSTRUAL: '#d45d7d',
  FOLLICULAR: '#7acea2',
  OVULATION: '#f5c76d',
  LUTEAL: '#a892ff',
}

export function UterusModel({ phase }: { phase: CyclePhase }) {
  const color = phaseColors[phase]

  return (
    <group position={[0, 0, 0]}>
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshStandardMaterial color={color} transparent opacity={0.72} roughness={0.3} metalness={0.08} />
      </mesh>
      <mesh position={[0, -0.5, 0]} scale={[1.25, 0.8, 1.05]}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshStandardMaterial color="#f8dfe8" transparent opacity={0.35} />
      </mesh>
      <mesh position={[0, 0.7, 1.2]} rotation={[0.7, 0, 0]}>
        <torusGeometry args={[0.9, 0.08, 16, 100]} />
        <meshStandardMaterial color="#dfe7ff" emissive={color} emissiveIntensity={0.18} />
      </mesh>
    </group>
  )
}
