import { addDays, differenceInCalendarDays, formatISO } from 'date-fns'

import type { CyclePrediction } from '../../types'
import { calculatePhaseContext } from './phaseCalculator'
import type { CycleEngineInput } from './cycleTypes'

export function calculateCyclePrediction(input: CycleEngineInput): CyclePrediction {
  const today = typeof input.today === 'string' ? new Date(input.today) : new Date(input.today ?? new Date())
  const lastPeriodStart = new Date(input.lastPeriodStart)
  const cycleLength = Number(input.averageCycleLength) || 28
  const periodLength = Number(input.periodLength) || 5

  const phaseContext = calculatePhaseContext({ ...input, today })

  const nextPeriodDate = addDays(lastPeriodStart, cycleLength)
  const ovulationDate = phaseContext.ovulationDate
  const fertileWindow = {
    start: formatISO(addDays(ovulationDate, -2), { representation: 'date' }),
    end: formatISO(addDays(ovulationDate, 2), { representation: 'date' }),
  }

  return {
    currentCycleDay: phaseContext.dayInCycle,
    currentPhase: phaseContext.phase,
    estimatedNextPeriod: formatISO(nextPeriodDate, { representation: 'date' }),
    estimatedOvulation: formatISO(ovulationDate, { representation: 'date' }),
    estimatedFertileWindow: fertileWindow,
    cycleLength,
    periodLength,
    isEstimate: true,
  }
}

export function getCycleDayProgress(input: CycleEngineInput): number {
  const today = typeof input.today === 'string' ? new Date(input.today) : new Date(input.today ?? new Date())
  const lastPeriodStart = new Date(input.lastPeriodStart)
  const cycleLength = Number(input.averageCycleLength) || 28

  const currentDay = differenceInCalendarDays(today, lastPeriodStart) + 1
  return Math.min(100, Math.max(0, (currentDay / cycleLength) * 100))
}
