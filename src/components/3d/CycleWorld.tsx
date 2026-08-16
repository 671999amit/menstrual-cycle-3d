import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls, Sparkles } from '@react-three/drei'
import type { CyclePhase } from '../../types'

import { CameraController } from './CameraController'
import { EggModel } from './EggModel'
import { FloatingParticles } from './FloatingParticles'
import { FollicleModel } from './FollicleModel'
import { Lighting } from './Lighting'
import { OvaryModel } from './OvaryModel'
import { PhaseEnvironment } from './PhaseEnvironment'
import { UterusModel } from './UterusModel'

export function CycleWorld({ phase = 'FOLLICULAR', compact = false, educational = false }: { phase?: CyclePhase; compact?: boolean; educational?: boolean }) {
  const autoRotateSpeedMap: Record<CyclePhase, number> = {
    MENSTRUAL: 0.5,
    FOLLICULAR: 0.8,
    OVULATION: 1.3,
    LUTEAL: 0.7,
  }

  const cameraDepth = compact ? 6.4 : educational ? 5.9 : 5.8
  const fov = compact ? 46 : 42
  const sparkleCount = compact ? 36 : educational ? 110 : 82
  const sparkleSize = compact ? 2.2 : educational ? 3.2 : 2.8

  return (
    <div className={compact ? 'cycle-world compact' : educational ? 'cycle-world educational' : 'cycle-world'}>
      <Canvas camera={{ position: [0, 0.7, cameraDepth], fov }} dpr={[1, 1.8]} shadows>
        <color attach="background" args={['#f8f6f4']} />
        <fog attach="fog" args={['#f8f6f4', 6, 18]} />
        <Lighting phase={phase} />
        <PhaseEnvironment phase={phase} />
        <OvaryModel />
        <FollicleModel />
        <UterusModel phase={phase} />
        <EggModel />
        <FloatingParticles />
        <Sparkles count={sparkleCount} scale={6} size={sparkleSize} speed={0.45} opacity={0.9} color="#dfeafe" />
        <CameraController phase={phase} educational={educational} />
        <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI / 2.7} maxPolarAngle={Math.PI / 1.9} autoRotate autoRotateSpeed={autoRotateSpeedMap[phase]} />
        <Environment preset="sunset" />
      </Canvas>
    </div>
  )
}
