import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const supabaseClient: SupabaseClient | null = url && anonKey ? createClient(url, anonKey) : null

export const isSupabaseConfigured = Boolean(supabaseClient)

export const mockStorage = {
  get<T>(key: string, fallback: T): T {
    if (typeof window === 'undefined') return fallback
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback

    try {
      return JSON.parse(raw) as T
    } catch {
      return fallback
    }
  },
  set<T>(key: string, value: T) {
    if (typeof window === 'undefined') return
    window.localStorage.setItem(key, JSON.stringify(value))
  },
  remove(key: string) {
    if (typeof window === 'undefined') return
    window.localStorage.removeItem(key)
  },
}

export const supabaseAdapter = {
  async getItem<T>(key: string, fallback: T): Promise<T> {
    return mockStorage.get<T>(key, fallback)
  },
  async setItem<T>(key: string, value: T): Promise<T> {
    mockStorage.set(key, value)
    return value
  },
  async removeItem(key: string): Promise<void> {
    mockStorage.remove(key)
  },
}
