interface DurationInputProps {
  label: string
  value: number // seconds
  min?: number
  max?: number
  onChange: (seconds: number) => void
}

export function DurationInput({ label, value, min = 60, max = 90 * 60, onChange }: DurationInputProps) {
  const minutes = Math.round(value / 60)

  const clamp = (v: number) => Math.min(max / 60, Math.max(min / 60, v))

  return (
    <div className="flex items-center justify-between gap-4">
      <label className="text-sm text-gray-700 dark:text-gray-300">{label}</label>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onChange(clamp(minutes - 1) * 60)}
          className="w-7 h-7 rounded flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-lg leading-none"
          aria-label="Decrease"
        >
          −
        </button>
        <input
          type="number"
          value={minutes}
          min={min / 60}
          max={max / 60}
          onChange={(e) => {
            const v = parseInt(e.target.value, 10)
            if (!isNaN(v)) onChange(clamp(v) * 60)
          }}
          className="w-14 text-center text-sm font-medium rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 py-1 focus:outline-none focus:ring-2 focus:ring-red-300 dark:focus:ring-red-700"
        />
        <span className="text-xs text-gray-400 dark:text-gray-500">min</span>
        <button
          type="button"
          onClick={() => onChange(clamp(minutes + 1) * 60)}
          className="w-7 h-7 rounded flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-lg leading-none"
          aria-label="Increase"
        >
          +
        </button>
      </div>
    </div>
  )
}
