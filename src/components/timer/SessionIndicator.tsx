import { useTimerStore } from '@/store/timerStore'
import { useSettingsStore } from '@/store/settingsStore'
import { MODE_COLORS } from '@/types'

export function SessionIndicator() {
  const { sessionsCompletedInCycle } = useTimerStore()
  const { longBreakInterval } = useSettingsStore()
  const color = MODE_COLORS.work

  return (
    <div
      className="flex gap-1.5 mt-4"
      aria-label={`${sessionsCompletedInCycle} of ${longBreakInterval} sessions completed`}
    >
      {Array.from({ length: longBreakInterval }).map((_, i) => (
        <div
          key={i}
          className={`w-2 h-2 rounded-full transition-all ${
            i < sessionsCompletedInCycle ? '' : 'bg-gray-300 dark:bg-gray-600'
          }`}
          style={i < sessionsCompletedInCycle ? { backgroundColor: color } : {}}
        />
      ))}
    </div>
  )
}
