import { useStatsStore } from '@/store/statsStore'

export function TaskStats() {
  const { taskHistory } = useStatsStore()

  const sorted = [...taskHistory].sort((a, b) => b.count - a.count).slice(0, 10)

  if (sorted.length === 0) {
    return (
      <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-4">
        No task data yet. Complete some sessions with an active task!
      </p>
    )
  }

  const maxCount = sorted[0].count

  return (
    <div className="flex flex-col gap-2">
      {sorted.map((record) => (
        <div key={record.taskId} className="flex items-center gap-3">
          <span className="text-sm text-gray-700 dark:text-gray-300 truncate flex-1">
            {record.taskName}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-20 h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-red-400"
                style={{ width: `${(record.count / maxCount) * 100}%` }}
              />
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400 tabular-nums w-4 text-right">
              {record.count}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
