import { useTimerStore } from '@/store/timerStore'
import { useSettingsStore } from '@/store/settingsStore'
import type { TimerMode } from '@/types'
import { MODE_LABELS, MODE_COLORS } from '@/types'

const MODES: TimerMode[] = ['work', 'shortBreak', 'longBreak']

export function ModeSelector() {
  const timer = useTimerStore()
  const settings = useSettingsStore()

  const handleSelect = (mode: TimerMode) => {
    timer.setMode(mode, settings.durations[mode])
  }

  return (
    <div className="flex gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-full">
      {MODES.map((mode) => {
        const isActive = timer.mode === mode
        const color = MODE_COLORS[mode]
        return (
          <button
            key={mode}
            onClick={() => handleSelect(mode)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap ${
              isActive
                ? 'text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
            style={isActive ? { backgroundColor: color } : {}}
            aria-pressed={isActive}
          >
            {MODE_LABELS[mode]}
          </button>
        )
      })}
    </div>
  )
}
