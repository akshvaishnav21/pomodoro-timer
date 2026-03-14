import { create } from 'zustand'
import type { TimerMode, TimerStatus } from '@/types'

interface TimerState {
  mode: TimerMode
  status: TimerStatus
  remainingSeconds: number
  totalSeconds: number
  sessionsCompletedInCycle: number // 0-3, resets at longBreakInterval
  activeTaskId: string | null
  // Wall-clock end time for drift compensation (ms since epoch)
  endTime: number | null

  start: (totalSeconds: number) => void
  pause: () => void
  resume: () => void
  reset: (totalSeconds: number) => void
  setMode: (mode: TimerMode, totalSeconds: number) => void
  syncFromWallClock: () => void
  completeSession: () => void
  incrementCycle: (longBreakInterval: number) => void
  setActiveTask: (id: string | null) => void
  setRemainingSeconds: (s: number) => void
}

export const useTimerStore = create<TimerState>((set, get) => ({
  mode: 'work',
  status: 'idle',
  remainingSeconds: 25 * 60,
  totalSeconds: 25 * 60,
  sessionsCompletedInCycle: 0,
  activeTaskId: null,
  endTime: null,

  start: (totalSeconds) => {
    const { remainingSeconds } = get()
    const endTime = Date.now() + remainingSeconds * 1000
    set({ status: 'running', totalSeconds, endTime })
  },

  pause: () => {
    set({ status: 'paused', endTime: null })
  },

  resume: () => {
    const { remainingSeconds } = get()
    const endTime = Date.now() + remainingSeconds * 1000
    set({ status: 'running', endTime })
  },

  reset: (totalSeconds) => {
    set({
      status: 'idle',
      remainingSeconds: totalSeconds,
      totalSeconds,
      endTime: null,
    })
  },

  setMode: (mode, totalSeconds) => {
    set({
      mode,
      status: 'idle',
      remainingSeconds: totalSeconds,
      totalSeconds,
      endTime: null,
    })
  },

  syncFromWallClock: () => {
    const { endTime, status } = get()
    if (status !== 'running' || endTime === null) return
    const remaining = Math.max(0, Math.round((endTime - Date.now()) / 1000))
    set({ remainingSeconds: remaining })
    if (remaining === 0) {
      get().completeSession()
    }
  },

  completeSession: () => {
    set({ status: 'idle', remainingSeconds: 0, endTime: null })
  },

  incrementCycle: (longBreakInterval) => {
    set((s) => ({
      sessionsCompletedInCycle: (s.sessionsCompletedInCycle + 1) % longBreakInterval,
    }))
  },

  setActiveTask: (id) => set({ activeTaskId: id }),

  setRemainingSeconds: (s) => set({ remainingSeconds: s }),
}))
