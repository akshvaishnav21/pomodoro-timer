export type TimerMode = 'work' | 'shortBreak' | 'longBreak'
export type TimerStatus = 'idle' | 'running' | 'paused'
export type SoundType = 'bell' | 'digital' | 'chime'

export interface Task {
  id: string
  name: string
  estimatedPomodoros: number
  completedPomodoros: number
  done: boolean
  createdAt: string
}

export interface DayRecord {
  date: string // 'YYYY-MM-DD'
  count: number
}

export interface TaskRecord {
  taskId: string
  taskName: string
  count: number
}

export interface Settings {
  durations: {
    work: number
    shortBreak: number
    longBreak: number
  }
  longBreakInterval: number
  autoStartBreaks: boolean
  autoStartWork: boolean
  sound: {
    enabled: boolean
    volume: number
    notificationSound: SoundType
  }
}

export const MODE_LABELS: Record<TimerMode, string> = {
  work: 'Work',
  shortBreak: 'Short Break',
  longBreak: 'Long Break',
}

export const MODE_COLORS: Record<TimerMode, string> = {
  work: '#ef4444',
  shortBreak: '#22c55e',
  longBreak: '#3b82f6',
}

export const MODE_TEXT_CLASS: Record<TimerMode, string> = {
  work: 'text-work',
  shortBreak: 'text-shortBreak',
  longBreak: 'text-longBreak',
}

export const MODE_BG_CLASS: Record<TimerMode, string> = {
  work: 'bg-work',
  shortBreak: 'bg-shortBreak',
  longBreak: 'bg-longBreak',
}

export const MODE_BORDER_CLASS: Record<TimerMode, string> = {
  work: 'border-work',
  shortBreak: 'border-shortBreak',
  longBreak: 'border-longBreak',
}
