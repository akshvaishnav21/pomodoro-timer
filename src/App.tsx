import { useState, useEffect } from 'react'
import { useTimerStore } from '@/store/timerStore'
import { useTaskStore } from '@/store/taskStore'
import { useSettingsStore } from '@/store/settingsStore'
import { useTimer } from '@/hooks/useTimer'
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts'
import { TimerCircle } from '@/components/timer/TimerCircle'
import { TimerDisplay } from '@/components/timer/TimerDisplay'
import { TimerControls } from '@/components/timer/TimerControls'
import { ModeSelector } from '@/components/timer/ModeSelector'
import { SessionIndicator } from '@/components/timer/SessionIndicator'
import { TaskList } from '@/components/tasks/TaskList'
import { StatsPanel } from '@/components/stats/StatsPanel'
import { SettingsPanel } from '@/components/settings/SettingsPanel'
import { TabNav, type Tab } from '@/components/layout/TabNav'
import { MODE_COLORS } from '@/types'
import { getProgress, formatTime } from '@/utils/time'

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('timer')
  const [showSettings, setShowSettings] = useState(false)

  const timer = useTimerStore()
  const { tasks } = useTaskStore()
  useSettingsStore()

  // Activate core hooks
  useTimer()
  useKeyboardShortcuts()

  // Update document title
  useEffect(() => {
    const modeLabel = timer.mode === 'work' ? 'Work' : timer.mode === 'shortBreak' ? 'Break' : 'Long Break'
    if (timer.status === 'running') {
      document.title = `${formatTime(timer.remainingSeconds)} — ${modeLabel} | Pomodoro`
    } else {
      document.title = 'Pomodoro Timer'
    }
  }, [timer.remainingSeconds, timer.status, timer.mode])

  const color = MODE_COLORS[timer.mode]
  const progress = getProgress(timer.remainingSeconds, timer.totalSeconds)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
        <h1 className="font-semibold text-gray-900 dark:text-gray-100 text-base">
          🍅 Pomodoro
        </h1>
        <button
          onClick={() => setShowSettings(true)}
          className="p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Open settings"
          title="Settings"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
        </button>
      </header>

      {/* Tab nav */}
      <div className="bg-white dark:bg-gray-900">
        <TabNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      {/* Content */}
      <main className="flex-1 flex flex-col items-center px-4 py-6 max-w-lg mx-auto w-full">
        {/* Timer tab */}
        {activeTab === 'timer' && (
          <div className="flex flex-col items-center gap-6 w-full">
            <ModeSelector />

            <TimerCircle progress={progress} color={color} size={260}>
              <TimerDisplay />
            </TimerCircle>

            <SessionIndicator />

            <TimerControls />

            {/* Active task indicator */}
            {timer.activeTaskId && (() => {
              const activeTask = tasks.find((t) => t.id === timer.activeTaskId)
              return activeTask ? (
                <div
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm"
                  style={{ backgroundColor: color + '15', color }}
                >
                  <span>🍅</span>
                  <span className="font-medium truncate max-w-[200px]">
                    {activeTask.name}
                  </span>
                </div>
              ) : null
            })()}

            {/* Keyboard shortcuts hint */}
            <p className="text-xs text-gray-300 dark:text-gray-600 text-center">
              Space to start/pause · R to reset · 1/2/3 to switch mode
            </p>
          </div>
        )}

        {/* Tasks tab */}
        {activeTab === 'tasks' && (
          <div className="w-full">
            <TaskList />
          </div>
        )}

        {/* Stats tab */}
        {activeTab === 'stats' && (
          <div className="w-full">
            <StatsPanel />
          </div>
        )}
      </main>

      {/* Settings modal */}
      {showSettings && (
        <SettingsPanel
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  )
}
