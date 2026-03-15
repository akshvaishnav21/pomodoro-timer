import { useState } from 'react'
import { useTaskStore } from '@/store/taskStore'

export function TaskForm() {
  const [name, setName] = useState('')
  const [estimated, setEstimated] = useState(1)
  const [showEstimate, setShowEstimate] = useState(false)
  const { addTask } = useTaskStore()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    addTask(trimmed, estimated)
    setName('')
    setEstimated(1)
    setShowEstimate(false)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <div className="flex gap-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Add a task..."
          className="flex-1 px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-300 dark:focus:ring-red-700 transition-colors"
          maxLength={100}
        />
        <button
          type="button"
          onClick={() => setShowEstimate((v) => !v)}
          className="px-2.5 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          title="Set estimated pomodoros"
          aria-label="Toggle pomodoro estimate"
        >
          🍅 {estimated}
        </button>
        <button
          type="submit"
          disabled={!name.trim()}
          className="px-4 py-2 text-sm rounded-lg bg-red-500 dark:bg-red-400 text-white font-medium hover:bg-red-600 dark:hover:bg-red-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Add
        </button>
      </div>

      {showEstimate && (
        <div className="flex items-center gap-2 px-1">
          <span className="text-xs text-gray-500 dark:text-gray-400">Estimated pomodoros:</span>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5, 6, 8].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setEstimated(n)}
                className={`w-7 h-7 rounded text-xs font-medium transition-colors ${
                  estimated === n
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      )}
    </form>
  )
}
