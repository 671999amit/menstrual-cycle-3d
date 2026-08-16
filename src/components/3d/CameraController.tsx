import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

import type { CyclePhase } from '../../types'

const phasePosition: Record<CyclePhase, [number, number, number]> = {
  MENSTRUAL: [0, 0.4, 5.2],
  FOLLICULAR: [0.3, 0.9, 5.5],
  OVULATION: [0.7, 1.1, 5.8],
  LUTEAL: [0.2, 0.7, 5.4],
}

export function CameraController({ phase, educational = false }: { phase: CyclePhase; educational?: boolean }) {
  const cameraTarget = useRef(new THREE.Vector3(0, 0.4, 0))

  useFrame(({ camera }) => {
    const nextPosition = phasePosition[phase]
    const focus = educational ? [0, 0.1, 0] : [0, 0.4, 0]
    camera.position.lerp(new THREE.Vector3(...nextPosition), 0.03)
    cameraTarget.current.lerp(new THREE.Vector3(...focus), 0.04)
    camera.lookAt(cameraTarget.current)
  })

  return null
}
