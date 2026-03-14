import { useTimerStore } from '@/store/timerStore'
import { formatTime } from '@/utils/time'
import { MODE_LABELS } from '@/types'

export function TimerDisplay() {
  const { remainingSeconds, mode } = useTimerStore()

  return (
    <div className="flex flex-col items-center">
      <span className="font-mono text-6xl font-bold tabular-nums text-gray-800 dark:text-gray-100 leading-none">
        {formatTime(remainingSeconds)}
      </span>
      <span className="mt-2 text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-widest">
        {MODE_LABELS[mode]}
      </span>
    </div>
  )
}
