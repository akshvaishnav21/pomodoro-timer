import { useStatsStore } from '@/store/statsStore'
import { DailyChart } from './DailyChart'
import { TaskStats } from './TaskStats'

export function StatsPanel() {
  const stats = useStatsStore()
  const todayCount = stats.getTodayCount()
  const streak = stats.getStreak()
  const totalAll = stats.history.reduce((sum, r) => sum + r.count, 0)

  return (
    <div className="flex flex-col gap-6">
      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-3">
        <StatCard label="Today" value={todayCount} emoji="🍅" />
        <StatCard label="Streak" value={streak} emoji="🔥" suffix="d" />
        <StatCard label="Total" value={totalAll} emoji="✅" />
      </div>

      {/* Daily chart */}
      <section>
        <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">
          Last 14 Days
        </h3>
        {totalAll === 0 ? (
          <div className="py-8 text-center text-gray-400 dark:text-gray-500">
            <div className="text-3xl mb-2">📊</div>
            <p className="text-sm">Complete some pomodoros to see your stats!</p>
          </div>
        ) : (
          <DailyChart />
        )}
      </section>

      {/* Task breakdown */}
      <section>
        <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">
          By Task
        </h3>
        <TaskStats />
      </section>

      {/* Clear button */}
      {totalAll > 0 && (
        <button
          onClick={() => {
            if (confirm('Clear all history? This cannot be undone.')) {
              stats.clearHistory()
            }
          }}
          className="text-xs text-gray-300 dark:text-gray-600 hover:text-red-400 dark:hover:text-red-400 transition-colors self-center"
        >
          Clear all history
        </button>
      )}
    </div>
  )
}

function StatCard({ label, value, emoji, suffix = '' }: { label: string; value: number; emoji: string; suffix?: string }) {
  return (
    <div className="flex flex-col items-center gap-1 p-3 rounded-xl bg-gray-50 dark:bg-gray-800">
      <span className="text-xl">{emoji}</span>
      <span className="text-xl font-bold tabular-nums text-gray-800 dark:text-gray-100">
        {value}{suffix}
      </span>
      <span className="text-xs text-gray-400 dark:text-gray-500">{label}</span>
    </div>
  )
}
