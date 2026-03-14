import { useTaskStore } from '@/store/taskStore'
import { useTimerStore } from '@/store/timerStore'
import { MODE_COLORS } from '@/types'
import { TaskPomodoros } from './TaskPomodoros'
import type { Task } from '@/types'

interface TaskItemProps {
  task: Task
}

export function TaskItem({ task }: TaskItemProps) {
  const { toggleDone, removeTask, setActive } = useTaskStore()
  const { activeTaskId, setActiveTask, mode } = useTimerStore()

  const isActive = activeTaskId === task.id
  const activeColor = MODE_COLORS[mode]

  const handleSetActive = () => {
    setActiveTask(isActive ? null : task.id)
    setActive(isActive ? null : task.id)
  }

  return (
    <div
      className={`group flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${
        isActive
          ? 'border-opacity-50 bg-opacity-5'
          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
      } ${task.done ? 'opacity-60' : ''}`}
      style={
        isActive
          ? { borderColor: activeColor, backgroundColor: activeColor + '10' }
          : {}
      }
    >
      {/* Checkbox */}
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => toggleDone(task.id)}
        className="w-4 h-4 rounded cursor-pointer accent-red-500 shrink-0"
        aria-label={`Mark "${task.name}" as done`}
      />

      {/* Task name */}
      <button
        onClick={handleSetActive}
        className={`flex-1 text-left text-sm font-medium transition-colors ${
          task.done
            ? 'line-through text-gray-400 dark:text-gray-500'
            : 'text-gray-800 dark:text-gray-100'
        }`}
        title={isActive ? 'Deselect task' : 'Set as active task'}
      >
        {task.name}
      </button>

      {/* Pomodoro count */}
      <TaskPomodoros completed={task.completedPomodoros} estimated={task.estimatedPomodoros} />

      {/* Active indicator */}
      {isActive && (
        <span
          className="w-2 h-2 rounded-full shrink-0"
          style={{ backgroundColor: activeColor }}
          aria-label="Active task"
        />
      )}

      {/* Delete button */}
      <button
        onClick={() => removeTask(task.id)}
        className="p-1 rounded text-gray-300 dark:text-gray-600 hover:text-red-400 dark:hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all shrink-0"
        aria-label={`Delete task "${task.name}"`}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  )
}
