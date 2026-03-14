import { useSettingsStore } from '@/store/settingsStore'
import { playNotification } from '@/utils/audio'
import type { SoundType } from '@/types'

const SOUND_OPTIONS: { value: SoundType; label: string }[] = [
  { value: 'bell', label: 'Bell' },
  { value: 'digital', label: 'Digital' },
  { value: 'chime', label: 'Chime' },
]

export function SoundSettings() {
  const { sound, updateSound } = useSettingsStore()

  const handlePreview = () => {
    playNotification(sound.notificationSound, sound.volume)
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Enable toggle */}
      <div className="flex items-center justify-between">
        <label className="text-sm text-gray-700 dark:text-gray-300">Sound notifications</label>
        <button
          type="button"
          role="switch"
          aria-checked={sound.enabled}
          onClick={() => updateSound({ enabled: !sound.enabled })}
          className={`relative w-10 h-5.5 rounded-full transition-colors ${
            sound.enabled ? 'bg-red-500' : 'bg-gray-300 dark:bg-gray-600'
          }`}
          style={{ height: '22px' }}
        >
          <span
            className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
              sound.enabled ? 'translate-x-5' : 'translate-x-0.5'
            }`}
          />
        </button>
      </div>

      {sound.enabled && (
        <>
          {/* Sound type */}
          <div className="flex items-center justify-between">
            <label className="text-sm text-gray-700 dark:text-gray-300">Sound</label>
            <div className="flex gap-1">
              {SOUND_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => updateSound({ notificationSound: opt.value })}
                  className={`px-3 py-1 text-xs rounded-full transition-colors ${
                    sound.notificationSound === opt.value
                      ? 'bg-red-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Volume */}
          <div className="flex items-center gap-3">
            <label className="text-sm text-gray-700 dark:text-gray-300 shrink-0">Volume</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={sound.volume}
              onChange={(e) => updateSound({ volume: parseFloat(e.target.value) })}
              className="flex-1 accent-red-500"
            />
            <span className="text-xs text-gray-400 dark:text-gray-500 w-8 text-right tabular-nums">
              {Math.round(sound.volume * 100)}%
            </span>
          </div>

          {/* Preview */}
          <button
            onClick={handlePreview}
            className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors text-left"
          >
            ▶ Preview sound
          </button>
        </>
      )}
    </div>
  )
}
