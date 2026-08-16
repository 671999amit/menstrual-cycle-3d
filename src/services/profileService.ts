import type { Profile } from '../types'
import { mockStorage } from './supabase/client'

const STORAGE_KEY = 'cycle-profile'

export const profileService = {
  async getProfile(): Promise<Profile | null> {
    return mockStorage.get<Profile | null>(STORAGE_KEY, null)
  },

  async saveProfile(profile: Profile): Promise<Profile> {
    mockStorage.set(STORAGE_KEY, profile)
    return profile
  },
}
