import { useEffect, useState } from 'react'

import type { CycleState } from './cycleTypes'

const STORAGE_KEY = 'evercycle-cycle-state'

const readStoredCycle = (): CycleState | null => {
  if (typeof window === 'undefined') return null

  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) return null

  try {
    return JSON.parse(raw) as CycleState
  } catch {
    return null
  }
}

const writeStoredCycle = (cycle: CycleState | null) => {
  if (typeof window === 'undefined') return

  if (!cycle) {
    window.localStorage.removeItem(STORAGE_KEY)
    return
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cycle))
}

interface CycleStoreState {
  cycle: CycleState | null
  listeners: Array<() => void>
  setCycle: (cycle: CycleState) => void
  reset: () => void
}

const cycleStore: CycleStoreState = {
  cycle: readStoredCycle(),
  listeners: [],
  setCycle(nextCycle) {
    this.cycle = nextCycle
    writeStoredCycle(nextCycle)
    this.listeners.forEach((listener) => listener())
  },
  reset() {
    this.cycle = null
    writeStoredCycle(null)
    this.listeners.forEach((listener) => listener())
  },
}

export function useCycleStore() {
  const [cycle, setCycleState] = useState<CycleState | null>(cycleStore.cycle)

  useEffect(() => {
    const listener = () => setCycleState(cycleStore.cycle)
    cycleStore.listeners.push(listener)

    return () => {
      const index = cycleStore.listeners.indexOf(listener)
      if (index >= 0) cycleStore.listeners.splice(index, 1)
    }
  }, [])

  return {
    cycle,
    setCycle: (nextCycle: CycleState) => cycleStore.setCycle(nextCycle),
    reset: () => cycleStore.reset(),
  }
}
