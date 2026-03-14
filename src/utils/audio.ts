// Lazy AudioContext — initialized on first user interaction to satisfy browser autoplay policy
let audioCtx: AudioContext | null = null

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext()
  }
  return audioCtx
}

// Generate a simple beep using Web Audio API — no external files needed
function playBeep(
  frequency: number,
  duration: number,
  volume: number,
  type: OscillatorType = 'sine',
): void {
  try {
    const ctx = getAudioContext()
    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)

    oscillator.type = type
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime)

    gainNode.gain.setValueAtTime(volume, ctx.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)

    oscillator.start(ctx.currentTime)
    oscillator.stop(ctx.currentTime + duration)
  } catch {
    // Silently fail — audio is non-critical
  }
}

export type SoundPreset = 'bell' | 'digital' | 'chime'

export function playNotification(preset: SoundPreset, volume: number): void {
  const v = Math.max(0, Math.min(1, volume))
  if (v === 0) return

  switch (preset) {
    case 'bell':
      // Classic bell: three descending tones
      playBeep(880, 0.4, v * 0.6, 'sine')
      setTimeout(() => playBeep(660, 0.4, v * 0.6, 'sine'), 200)
      setTimeout(() => playBeep(440, 0.6, v * 0.6, 'sine'), 400)
      break
    case 'digital':
      // Digital beep: two quick high-pitched beeps
      playBeep(1000, 0.15, v * 0.5, 'square')
      setTimeout(() => playBeep(1000, 0.15, v * 0.5, 'square'), 200)
      break
    case 'chime':
      // Chime: ascending arpeggio
      playBeep(523, 0.3, v * 0.5, 'sine') // C5
      setTimeout(() => playBeep(659, 0.3, v * 0.5, 'sine'), 150) // E5
      setTimeout(() => playBeep(784, 0.3, v * 0.5, 'sine'), 300) // G5
      setTimeout(() => playBeep(1047, 0.5, v * 0.5, 'sine'), 450) // C6
      break
  }
}

// Call this on the first user interaction to "unlock" audio context
export function unlockAudio(): void {
  try {
    const ctx = getAudioContext()
    if (ctx.state === 'suspended') {
      void ctx.resume()
    }
  } catch {
    // ignore
  }
}
