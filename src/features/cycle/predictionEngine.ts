import { addDays, formatISO } from 'date-fns'

import { calculateCyclePrediction } from './cycleCalculator'
import type { CycleEngineInput } from './cycleTypes'

export function buildCyclePredictions(input: CycleEngineInput) {
  const prediction = calculateCyclePrediction(input)

  return {
    prediction,
    currentPhaseSummary: {
      label: prediction.currentPhase,
      estimatedNextPeriod: prediction.estimatedNextPeriod,
      estimatedOvulation: prediction.estimatedOvulation,
      fertileWindow: prediction.estimatedFertileWindow,
    },
    nextPhase: {
      startDate: formatISO(addDays(new Date(prediction.estimatedOvulation), 3), { representation: 'date' }),
      label: prediction.currentPhase === 'OVULATION' ? 'LUTEAL' : 'OVULATION',
    },
  }
}
