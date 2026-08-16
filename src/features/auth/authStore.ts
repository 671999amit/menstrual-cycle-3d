import { useEffect, useState } from 'react'

import type { AuthSession } from '../../types'

const STORAGE_KEY = 'cycle-auth-session'

const isBrowser = typeof window !== 'undefined'

const readSession = (): AuthSession | null => {
  if (!isBrowser) return null
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) return null

  try {
    return JSON.parse(raw) as AuthSession
  } catch {
    return null
  }
}

const writeSession = (session: AuthSession | null) => {
  if (!isBrowser) return
  if (!session) {
    window.localStorage.removeItem(STORAGE_KEY)
    return
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
}

const authStore = {
  session: readSession(),
  listeners: new Set<() => void>(),
  setSession(next: AuthSession | null) {
    this.session = next
    writeSession(next)
    this.listeners.forEach((listener) => listener())
  },
  subscribe(listener: () => void) {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  },
  getSnapshot() {
    return this.session
  },
}

export function useAuthStore() {
  const [session, setSession] = useState<AuthSession | null>(authStore.getSnapshot())

  useEffect(() => {
    const unsubscribe = authStore.subscribe(() => {
      setSession(authStore.getSnapshot())
    })

    return () => {
      unsubscribe()
    }
  }, [])

  return {
    session,
    isAuthenticated: Boolean(session?.isAuthenticated),
    setSession: authStore.setSession.bind(authStore),
  }
}

export function signUp(email: string, _password: string, fullName?: string) {
  const session: AuthSession = {
    userId: `user-${Date.now()}`,
    email,
    isAuthenticated: true,
  }

  authStore.setSession(session)
  if (fullName) {
    window.localStorage.setItem('cycle-profile-name', JSON.stringify(fullName))
  }
  return session
}

export function login(email: string, password: string) {
  const existing = readSession()
  if (existing) {
    authStore.setSession(existing)
    return existing
  }

  return signUp(email, password)
}

export function logout() {
  authStore.setSession(null)
}
