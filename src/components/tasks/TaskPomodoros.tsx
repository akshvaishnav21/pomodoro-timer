interface TaskPomodorosProps {
  completed: number
  estimated: number
}

export function TaskPomodoros({ completed, estimated }: TaskPomodorosProps) {
  return (
    <span className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 shrink-0">
      <span className="text-base" aria-hidden>🍅</span>
      <span className="tabular-nums">
        {completed}/{estimated}
      </span>
    </span>
  )
}
