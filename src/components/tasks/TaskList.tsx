import { useTaskStore } from '@/store/taskStore'
import { TaskItem } from './TaskItem'
import { TaskForm } from './TaskForm'

export function TaskList() {
  const { tasks, clearCompleted } = useTaskStore()
  const activeTasks = tasks.filter((t) => !t.done)
  const doneTasks = tasks.filter((t) => t.done)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
          Tasks
          {activeTasks.length > 0 && (
            <span className="ml-2 px-1.5 py-0.5 text-xs rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 font-normal normal-case tracking-normal">
              {activeTasks.length}
            </span>
          )}
        </h2>
        {doneTasks.length > 0 && (
          <button
            onClick={clearCompleted}
            className="text-xs text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            Clear done
          </button>
        )}
      </div>

      {tasks.length === 0 ? (
        <div className="py-8 text-center text-gray-400 dark:text-gray-500">
          <div className="text-3xl mb-2">📋</div>
          <p className="text-sm">No tasks yet. Add one below!</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {activeTasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
          {doneTasks.length > 0 && activeTasks.length > 0 && (
            <div className="border-t border-gray-100 dark:border-gray-800 my-1" />
          )}
          {doneTasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </div>
      )}

      <TaskForm />
    </div>
  )
}
