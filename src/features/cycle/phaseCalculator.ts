import { addDays, differenceInCalendarDays, isAfter, isBefore } from 'date-fns'

import type { CyclePhase } from '../../types'
import type { CycleEngineInput, PhaseContext } from './cycleTypes'

export function calculatePhaseContext(input: CycleEngineInput): PhaseContext {
  const today = typeof input.today === 'string' ? new Date(input.today) : new Date(input.today ?? new Date())
  const lastPeriodStart = new Date(input.lastPeriodStart)
  const cycleLength = Number(input.averageCycleLength) || 28
  const periodLength = Number(input.periodLength) || 5

  const dayInCycle = differenceInCalendarDays(today, lastPeriodStart) + 1
  const nextPeriodDate = addDays(lastPeriodStart, cycleLength)
  const ovulationDate = addDays(lastPeriodStart, 14)
  const fertileWindowStart = addDays(ovulationDate, -2)
  const fertileWindowEnd = addDays(ovulationDate, 2)

  const daysUntilNextPeriod = Math.max(0, differenceInCalendarDays(nextPeriodDate, today))
  const daysUntilOvulation = Math.max(0, differenceInCalendarDays(ovulationDate, today))

  let phase: CyclePhase = 'FOLLICULAR'

  if (dayInCycle <= periodLength) {
    phase = 'MENSTRUAL'
  } else if (dayInCycle <= 14) {
    phase = 'FOLLICULAR'
  } else if (dayInCycle <= 16) {
    phase = 'OVULATION'
  } else {
    phase = 'LUTEAL'
  }

  if (isAfter(today, nextPeriodDate)) {
    phase = 'MENSTRUAL'
  }

  if (dayInCycle <= 0) {
    phase = 'MENSTRUAL'
  }

  return {
    phase,
    dayInCycle: Math.max(1, dayInCycle),
    daysUntilNextPeriod,
    daysUntilOvulation,
    fertileWindowStart,
    fertileWindowEnd,
    nextPeriodDate,
    ovulationDate,
  }
}

export function getPhaseDescription(phase: CyclePhase): string {
  const descriptions: Record<CyclePhase, string> = {
    MENSTRUAL: 'Bleeding and renewal; the uterine lining is shedding.',
    FOLLICULAR: 'Follicles mature and the body prepares for a potential ovulation window.',
    OVULATION: 'The dominant follicle releases an egg during the fertile window.',
    LUTEAL: 'The body supports a potential pregnancy and prepares for the next cycle.',
  }

  return descriptions[phase]
}

export function isWithinFertileWindow(date: Date, fertileWindowStart: Date, fertileWindowEnd: Date): boolean {
  return !isBefore(date, fertileWindowStart) && !isAfter(date, fertileWindowEnd)
}
