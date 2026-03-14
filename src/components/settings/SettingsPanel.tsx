import { useSettingsStore } from '@/store/settingsStore'
import { useTimerStore } from '@/store/timerStore'
import { DurationInput } from './DurationInput'
import { SoundSettings } from './SoundSettings'

interface SettingsPanelProps {
  onClose: () => void
}

export function SettingsPanel({ onClose }: SettingsPanelProps) {
  const settings = useSettingsStore()
  const timer = useTimerStore()

  const handleDurationChange = (mode: 'work' | 'shortBreak' | 'longBreak', seconds: number) => {
    settings.updateDuration(mode, seconds)
    // If timer is idle on this mode, update the remaining time too
    if (timer.status === 'idle' && timer.mode === mode) {
      timer.reset(seconds)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Panel */}
      <div className="relative w-full max-w-sm bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800">
          <h2 className="font-semibold text-gray-900 dark:text-gray-100">Settings</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Close settings"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-6 py-5 flex flex-col gap-6 max-h-[calc(100vh-8rem)] overflow-y-auto">
          {/* Timer durations */}
          <section>
            <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">
              Timer Durations
            </h3>
            <div className="flex flex-col gap-3">
              <DurationInput
                label="Work"
                value={settings.durations.work}
                min={60}
                max={90 * 60}
                onChange={(s) => handleDurationChange('work', s)}
              />
              <DurationInput
                label="Short Break"
                value={settings.durations.shortBreak}
                min={60}
                max={30 * 60}
                onChange={(s) => handleDurationChange('shortBreak', s)}
              />
              <DurationInput
                label="Long Break"
                value={settings.durations.longBreak}
                min={60}
                max={60 * 60}
                onChange={(s) => handleDurationChange('longBreak', s)}
              />
              <div className="flex items-center justify-between">
                <label className="text-sm text-gray-700 dark:text-gray-300">Long break every</label>
                <div className="flex items-center gap-2">
                  <select
                    value={settings.longBreakInterval}
                    onChange={(e) => settings.update({ longBreakInterval: parseInt(e.target.value) })}
                    className="text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-red-300"
                  >
                    {[2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                  <span className="text-sm text-gray-500 dark:text-gray-400">sessions</span>
                </div>
              </div>
            </div>
          </section>

          {/* Auto-start */}
          <section>
            <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">
              Auto-Start
            </h3>
            <div className="flex flex-col gap-3">
              {(
                [
                  { key: 'autoStartBreaks', label: 'Auto-start breaks' },
                  { key: 'autoStartWork', label: 'Auto-start work sessions' },
                ] as const
              ).map(({ key, label }) => (
                <div key={key} className="flex items-center justify-between">
                  <label className="text-sm text-gray-700 dark:text-gray-300">{label}</label>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings[key]}
                    onClick={() => settings.update({ [key]: !settings[key] })}
                    className={`relative rounded-full transition-colors ${settings[key] ? 'bg-red-500' : 'bg-gray-300 dark:bg-gray-600'}`}
                    style={{ width: 40, height: 22 }}
                  >
                    <span
                      className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                        settings[key] ? 'translate-x-5' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Sound */}
          <section>
            <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">
              Sound
            </h3>
            <SoundSettings />
          </section>
        </div>
      </div>
    </div>
  )
}
