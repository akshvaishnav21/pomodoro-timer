import { useCallback } from 'react'
import { useSettingsStore } from '@/store/settingsStore'
import { playNotification, unlockAudio } from '@/utils/audio'

export function useSound() {
  const { sound } = useSettingsStore()

  const play = useCallback(() => {
    if (!sound.enabled) return
    unlockAudio()
    playNotification(sound.notificationSound, sound.volume)
  }, [sound])

  return { play }
}
