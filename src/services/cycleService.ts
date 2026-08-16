import { calculateCyclePrediction } from '../features/cycle/cycleCalculator'
import type { CycleInput } from '../types'

export const cycleService = {
  computePrediction(input: Pick<CycleInput, 'lastPeriodStart' | 'averageCycleLength' | 'periodLength'>) {
    return calculateCyclePrediction({
      lastPeriodStart: input.lastPeriodStart,
      averageCycleLength: input.averageCycleLength,
      periodLength: input.periodLength,
    })
  },

  createCycle(input: Omit<CycleInput, 'id' | 'createdAt' | 'updatedAt'>) {
    return {
      ...input,
      id: `cycle-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  },
}
