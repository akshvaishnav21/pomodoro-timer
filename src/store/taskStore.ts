import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nanoid } from 'nanoid'
import type { Task } from '@/types'

interface TaskState {
  tasks: Task[]
  activeTaskId: string | null

  addTask: (name: string, estimatedPomodoros?: number) => void
  removeTask: (id: string) => void
  toggleDone: (id: string) => void
  setActive: (id: string | null) => void
  incrementPomodoro: (id: string) => void
  clearCompleted: () => void
  updateTask: (id: string, patch: Partial<Pick<Task, 'name' | 'estimatedPomodoros'>>) => void
}

export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasks: [],
      activeTaskId: null,

      addTask: (name, estimatedPomodoros = 1) =>
        set((s) => ({
          tasks: [
            ...s.tasks,
            {
              id: nanoid(),
              name,
              estimatedPomodoros,
              completedPomodoros: 0,
              done: false,
              createdAt: new Date().toISOString(),
            },
          ],
        })),

      removeTask: (id) =>
        set((s) => ({
          tasks: s.tasks.filter((t) => t.id !== id),
          activeTaskId: s.activeTaskId === id ? null : s.activeTaskId,
        })),

      toggleDone: (id) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
        })),

      setActive: (id) => set({ activeTaskId: id }),

      incrementPomodoro: (id) =>
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === id ? { ...t, completedPomodoros: t.completedPomodoros + 1 } : t,
          ),
        })),

      clearCompleted: () =>
        set((s) => ({
          tasks: s.tasks.filter((t) => !t.done),
          activeTaskId: s.tasks.find((t) => t.id === s.activeTaskId && t.done)
            ? null
            : s.activeTaskId,
        })),

      updateTask: (id, patch) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)),
        })),
    }),
    {
      name: 'pomodoro-tasks',
      version: 1,
    },
  ),
)
