import type { CycleState } from './cycleTypes'

export const cycleData: CycleState = {
  userId: 'demo-user',
  lastPeriodStart: '2026-08-10',
  averageCycleLength: 29,
  periodLength: 5,
  prediction: {
    currentCycleDay: 7,
    currentPhase: 'FOLLICULAR',
    estimatedNextPeriod: '2026-09-08',
    estimatedOvulation: '2026-08-24',
    estimatedFertileWindow: {
      start: '2026-08-22',
      end: '2026-08-26',
    },
    cycleLength: 29,
    periodLength: 5,
    isEstimate: true,
  },
  lastUpdated: new Date().toISOString(),
}
