import { useEffect } from 'react'
import { useTimerStore } from '@/store/timerStore'
import { useSettingsStore } from '@/store/settingsStore'
import { unlockAudio } from '@/utils/audio'

export function useKeyboardShortcuts() {
  const timer = useTimerStore()
  const settings = useSettingsStore()

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Don't fire when typing in an input or textarea
      const target = e.target as HTMLElement
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return
      if (e.metaKey || e.ctrlKey || e.altKey) return

      unlockAudio()

      switch (e.key) {
        case ' ':
          e.preventDefault()
          if (timer.status === 'running') {
            timer.pause()
          } else if (timer.status === 'paused') {
            timer.resume()
          } else {
            timer.start(timer.totalSeconds)
          }
          break
        case 'r':
        case 'R':
          e.preventDefault()
          timer.reset(settings.durations[timer.mode])
          break
        case '1':
          e.preventDefault()
          timer.setMode('work', settings.durations.work)
          break
        case '2':
          e.preventDefault()
          timer.setMode('shortBreak', settings.durations.shortBreak)
          break
        case '3':
          e.preventDefault()
          timer.setMode('longBreak', settings.durations.longBreak)
          break
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [timer.status, timer.mode, settings.durations]) // eslint-disable-line react-hooks/exhaustive-deps
}
