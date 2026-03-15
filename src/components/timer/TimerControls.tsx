import { useTimerStore } from '@/store/timerStore'
import { useSettingsStore } from '@/store/settingsStore'
import { unlockAudio } from '@/utils/audio'
import { MODE_COLORS } from '@/types'

export function TimerControls() {
  const timer = useTimerStore()
  const settings = useSettingsStore()

  const handleStartPause = () => {
    unlockAudio()
    if (timer.status === 'running') {
      timer.pause()
    } else if (timer.status === 'paused') {
      timer.resume()
    } else {
      timer.start(timer.totalSeconds)
    }
  }

  const handleReset = () => {
    timer.reset(settings.durations[timer.mode])
  }

  const color = MODE_COLORS[timer.mode]
  const isRunning = timer.status === 'running'

  return (
    <div className="flex items-center gap-3 mt-6">
      <button
        onClick={handleReset}
        className="p-2.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-300 dark:hover:bg-gray-700 transition-colors"
        title="Reset (R)"
        aria-label="Reset timer"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      </button>

      <button
        onClick={handleStartPause}
        className="flex items-center gap-2 px-8 py-3 rounded-full text-white font-semibold text-lg shadow-lg hover:opacity-90 active:scale-95 transition-[opacity,transform]"
        style={{ backgroundColor: color }}
        title={isRunning ? 'Pause (Space)' : 'Start (Space)'}
        aria-label={isRunning ? 'Pause timer' : 'Start timer'}
      >
        {isRunning ? (
          <>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
            Pause
          </>
        ) : (
          <>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5,3 19,12 5,21" />
            </svg>
            {timer.status === 'paused' ? 'Resume' : 'Start'}
          </>
        )}
      </button>

      <button
        onClick={() => timer.setActiveTask(null)}
        className="p-2.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-300 dark:hover:bg-gray-700 transition-colors invisible"
        aria-hidden
      >
        {/* Spacer to balance layout */}
        <svg width="20" height="20" viewBox="0 0 24 24" />
      </button>
    </div>
  )
}
