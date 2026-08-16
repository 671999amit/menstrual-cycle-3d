import { type CyclePhase, type CyclePrediction } from '../../types'

export interface CycleState {
  userId: string
  lastPeriodStart: string
  averageCycleLength: number
  periodLength: number
  prediction: CyclePrediction
  lastUpdated: string
}

export interface CycleEngineInput {
  lastPeriodStart: string
  averageCycleLength: number
  periodLength: number
  today?: Date | string
}

export interface PhaseContext {
  phase: CyclePhase
  dayInCycle: number
  daysUntilNextPeriod: number
  daysUntilOvulation: number
  fertileWindowStart: Date
  fertileWindowEnd: Date
  nextPeriodDate: Date
  ovulationDate: Date
}

export const PHASE_ORDER: CyclePhase[] = ['MENSTRUAL', 'FOLLICULAR', 'OVULATION', 'LUTEAL']
