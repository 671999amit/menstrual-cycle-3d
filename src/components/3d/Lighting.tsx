import { useMemo } from 'react'

import type { CyclePhase } from '../../types'

const phasePalette: Record<CyclePhase, { color: string; intensity: number; rim: string }> = {
  MENSTRUAL: { color: '#f4a7b9', intensity: 1.2, rim: '#d65c82' },
  FOLLICULAR: { color: '#d7f7e4', intensity: 1.45, rim: '#67c58f' },
  OVULATION: { color: '#f7d28b', intensity: 1.8, rim: '#f1b450' },
  LUTEAL: { color: '#c4b7ff', intensity: 1.3, rim: '#8471d8' },
}

export function Lighting({ phase }: { phase: CyclePhase }) {
  const palette = useMemo(() => phasePalette[phase as CyclePhase], [phase])

  return (
    <>
      <ambientLight intensity={0.9} color={palette.color} />
      <directionalLight
        position={[2, 4, 3]}
        intensity={palette.intensity}
        color={palette.color}
        castShadow
      />
      <pointLight position={[-3, 1, -2]} intensity={1.3} color={palette.rim} />
      <pointLight position={[3, 2.5, 2]} intensity={0.8} color="#fff5f0" />
    </>
  )
}
