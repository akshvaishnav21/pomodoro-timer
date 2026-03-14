import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { DayRecord, TaskRecord } from '@/types'
import { todayKey } from '@/utils/time'

interface StatsState {
  history: DayRecord[]
  taskHistory: TaskRecord[]

  recordPomodoro: (taskId: string | null, taskName: string | null) => void
  getTodayCount: () => number
  getStreak: () => number
  clearHistory: () => void
}

export const useStatsStore = create<StatsState>()(
  persist(
    (set, get) => ({
      history: [],
      taskHistory: [],

      recordPomodoro: (taskId, taskName) => {
        const today = todayKey()
        set((s) => {
          // Update daily history
          const existing = s.history.find((r) => r.date === today)
          const history = existing
            ? s.history.map((r) => (r.date === today ? { ...r, count: r.count + 1 } : r))
            : [...s.history, { date: today, count: 1 }]

          // Update task history
          let taskHistory = s.taskHistory
          if (taskId && taskName) {
            const existingTask = taskHistory.find((r) => r.taskId === taskId)
            taskHistory = existingTask
              ? taskHistory.map((r) =>
                  r.taskId === taskId ? { ...r, count: r.count + 1, taskName } : r,
                )
              : [...taskHistory, { taskId, taskName, count: 1 }]
          }

          // Keep only last 90 days
          const cutoff = new Date()
          cutoff.setDate(cutoff.getDate() - 90)
          const cutoffStr = cutoff.toISOString().slice(0, 10)
          const trimmedHistory = history.filter((r) => r.date >= cutoffStr)

          return { history: trimmedHistory, taskHistory }
        })
      },

      getTodayCount: () => {
        const today = todayKey()
        return get().history.find((r) => r.date === today)?.count ?? 0
      },

      getStreak: () => {
        const { history } = get()
        if (history.length === 0) return 0

        const dateSet = new Set(history.map((r) => r.date))
        let streak = 0
        const d = new Date()

        // Check if today has a record; if not, start from yesterday
        const todayStr = todayKey()
        if (!dateSet.has(todayStr)) {
          d.setDate(d.getDate() - 1)
        }

        while (true) {
          const key = d.toISOString().slice(0, 10)
          if (!dateSet.has(key)) break
          streak++
          d.setDate(d.getDate() - 1)
        }

        return streak
      },

      clearHistory: () => set({ history: [], taskHistory: [] }),
    }),
    {
      name: 'pomodoro-stats',
      version: 1,
    },
  ),
)
