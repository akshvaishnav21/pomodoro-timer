import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Settings } from '@/types'

interface SettingsState extends Settings {
  update: (patch: Partial<Settings>) => void
  updateDuration: (mode: keyof Settings['durations'], seconds: number) => void
  updateSound: (patch: Partial<Settings['sound']>) => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      durations: {
        work: 25 * 60,
        shortBreak: 5 * 60,
        longBreak: 15 * 60,
      },
      longBreakInterval: 4,
      autoStartBreaks: false,
      autoStartWork: false,
      sound: {
        enabled: true,
        volume: 0.8,
        notificationSound: 'bell',
      },

      update: (patch) => set((s) => ({ ...s, ...patch })),

      updateDuration: (mode, seconds) =>
        set((s) => ({
          durations: { ...s.durations, [mode]: seconds },
        })),

      updateSound: (patch) =>
        set((s) => ({
          sound: { ...s.sound, ...patch },
        })),
    }),
    {
      name: 'pomodoro-settings',
      version: 1,
    },
  ),
)
