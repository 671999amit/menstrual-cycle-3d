import type { SharingPreference } from '../types'
import { mockStorage } from './supabase/client'

const STORAGE_KEY = 'cycle-sharing-preferences'

export const sharingService = {
  async getPreferences(): Promise<SharingPreference | null> {
    return mockStorage.get<SharingPreference | null>(STORAGE_KEY, null)
  },

  async savePreferences(preferences: SharingPreference): Promise<SharingPreference> {
    mockStorage.set(STORAGE_KEY, preferences)
    return preferences
  },
}
