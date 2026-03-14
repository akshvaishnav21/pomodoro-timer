import { useStatsStore } from '@/store/statsStore'
import { todayKey } from '@/utils/time'

const DAYS_TO_SHOW = 14

export function DailyChart() {
  const { history } = useStatsStore()

  // Build last N days
  const days: { date: string; label: string; count: number }[] = []
  for (let i = DAYS_TO_SHOW - 1; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const date = d.toISOString().slice(0, 10)
    const record = history.find((r) => r.date === date)
    const label = i === 0 ? 'Today' : d.toLocaleDateString('en', { weekday: 'short' })
    days.push({ date, label, count: record?.count ?? 0 })
  }

  const maxCount = Math.max(...days.map((d) => d.count), 1)
  const today = todayKey()

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-end gap-1.5 h-32">
        {days.map((day) => {
          const heightPct = (day.count / maxCount) * 100
          const isToday = day.date === today
          return (
            <div key={day.date} className="flex flex-col items-center gap-1 flex-1 min-w-0">
              <div className="w-full flex items-end justify-center" style={{ height: '100%' }}>
                {day.count > 0 ? (
                  <div
                    className={`w-full rounded-t transition-all ${
                      isToday ? 'bg-red-500' : 'bg-red-200 dark:bg-red-900'
                    }`}
                    style={{ height: `${heightPct}%` }}
                    title={`${day.count} pomodoro${day.count !== 1 ? 's' : ''}`}
                  />
                ) : (
                  <div className="w-full h-1 rounded bg-gray-100 dark:bg-gray-800" />
                )}
              </div>
              {day.count > 0 && (
                <span className="text-xs tabular-nums text-gray-500 dark:text-gray-400">
                  {day.count}
                </span>
              )}
            </div>
          )
        })}
      </div>
      <div className="flex gap-1.5">
        {days.map((day) => (
          <div key={day.date} className="flex-1 min-w-0 text-center">
            <span className="text-xs text-gray-400 dark:text-gray-500 truncate block">
              {day.label.slice(0, 3)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
