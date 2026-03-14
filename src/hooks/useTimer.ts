import { useEffect, useRef } from 'react'
import { useTimerStore } from '@/store/timerStore'
import { useTaskStore } from '@/store/taskStore'
import { useStatsStore } from '@/store/statsStore'
import { useSettingsStore } from '@/store/settingsStore'
import { playNotification } from '@/utils/audio'
import type { TimerMode } from '@/types'

export function useTimer() {
  const timer = useTimerStore()
  const { incrementPomodoro, activeTaskId, tasks } = useTaskStore()
  const { recordPomodoro } = useStatsStore()
  const settings = useSettingsStore()
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Main tick interval
  useEffect(() => {
    if (timer.status !== 'running') {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
      return
    }

    intervalRef.current = setInterval(() => {
      timer.syncFromWallClock()
    }, 250) // Check every 250ms for responsiveness

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [timer.status]) // eslint-disable-line react-hooks/exhaustive-deps

  // Handle session completion
  const prevStatus = useRef(timer.status)
  const prevRemaining = useRef(timer.remainingSeconds)

  useEffect(() => {
    const justCompleted =
      prevRemaining.current > 0 &&
      timer.remainingSeconds === 0 &&
      prevStatus.current === 'running'

    prevStatus.current = timer.status
    prevRemaining.current = timer.remainingSeconds

    if (!justCompleted) return

    // Play sound
    if (settings.sound.enabled) {
      playNotification(settings.sound.notificationSound, settings.sound.volume)
    }

    // If work session completed, record stats and increment task
    if (timer.mode === 'work') {
      const activeTask = tasks.find((t) => t.id === activeTaskId)
      if (activeTaskId) {
        incrementPomodoro(activeTaskId)
      }
      recordPomodoro(activeTaskId, activeTask?.name ?? null)

      timer.incrementCycle(settings.longBreakInterval)

      // Determine next mode
      const newCycleCount = (timer.sessionsCompletedInCycle + 1) % settings.longBreakInterval
      const nextMode: TimerMode =
        newCycleCount === 0 ? 'longBreak' : 'shortBreak'
      const nextDuration = settings.durations[nextMode]

      if (settings.autoStartBreaks) {
        timer.setMode(nextMode, nextDuration)
        timer.start(nextDuration)
      } else {
        timer.setMode(nextMode, nextDuration)
      }
    } else {
      // Break completed — go back to work
      const workDuration = settings.durations.work
      if (settings.autoStartWork) {
        timer.setMode('work', workDuration)
        timer.start(workDuration)
      } else {
        timer.setMode('work', workDuration)
      }
    }
  }, [timer.remainingSeconds, timer.status]) // eslint-disable-line react-hooks/exhaustive-deps

  // Tab visibility — resync when tab comes back into focus
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        timer.syncFromWallClock()
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
}
