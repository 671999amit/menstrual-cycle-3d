export type CyclePhase = 'MENSTRUAL' | 'FOLLICULAR' | 'OVULATION' | 'LUTEAL'

export type TrackingField =
  | 'flow'
  | 'cramps'
  | 'mood'
  | 'energy'
  | 'sleep'
  | 'appetite'
  | 'symptoms'
  | 'notes'

export type ConnectionStatus = 'PENDING' | 'CONNECTED' | 'DISCONNECTED'

export interface Profile {
  id: string
  email?: string | null
  fullName?: string | null
  gender?: string | null
  createdAt: string
  updatedAt: string
}

export interface CycleInput {
  id: string
  userId: string
  lastPeriodStart: string
  averageCycleLength: number
  periodLength: number
  createdAt: string
  updatedAt: string
}

export interface PeriodEntry {
  id: string
  cycleId: string
  date: string
  flow: number
  notes?: string | null
  createdAt: string
}

export interface DailyLog {
  id: string
  userId: string
  date: string
  flow?: number | null
  cramps?: number | null
  mood?: number | null
  energy?: number | null
  sleep?: number | null
  appetite?: number | null
  symptoms?: string[]
  notes?: string | null
  createdAt: string
  updatedAt: string
}

export interface Symptom {
  id: string
  userId: string
  name: string
  intensity?: number | null
  date: string
  createdAt: string
}

export interface PartnerConnection {
  id: string
  trackerId: string
  partnerId?: string | null
  pairingCode: string
  status: ConnectionStatus
  createdAt: string
  updatedAt: string
}

export interface SharingPreference {
  id: string
  userId: string
  shareCurrentPhase: boolean
  shareCycleDay: boolean
  shareEstimatedPeriod: boolean
  shareEstimatedFertileWindow: boolean
  shareSymptoms: boolean
  shareMood: boolean
  shareSupportReminders: boolean
  privateNotes: boolean
  createdAt: string
  updatedAt: string
}

export interface NotificationRecord {
  id: string
  userId: string
  type: string
  message: string
  read: boolean
  createdAt: string
}

export interface CyclePrediction {
  currentCycleDay: number
  currentPhase: CyclePhase
  estimatedNextPeriod: string
  estimatedOvulation: string
  estimatedFertileWindow: {
    start: string
    end: string
  }
  cycleLength: number
  periodLength: number
  isEstimate: boolean
}

export interface AuthSession {
  userId: string
  email?: string | null
  isAuthenticated: boolean
}

export interface OnboardingData {
  route: 'TRACKER' | 'PARTNER'
  lastPeriodStart: string
  averageCycleLength: number
  periodLength: number
  trackSymptoms: boolean
  connectPartner: boolean
}
