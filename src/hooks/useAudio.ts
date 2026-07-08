import { useCallback, useRef } from 'react'

/**
 * useAudio — manages game sound effects.
 *
 * Audio elements are created lazily on first play to comply with browser
 * autoplay policy (audio must be triggered by a user interaction).
 *
 * Falls back silently if audio loading fails (non-critical feature).
 */
export function useAudio(): {
  playJump: () => void
  playGameOver: () => void
} {
  const jumpRef = useRef<HTMLAudioElement | null>(null)
  const gameOverRef = useRef<HTMLAudioElement | null>(null)

  const getOrCreate = (
    ref: React.MutableRefObject<HTMLAudioElement | null>,
    src: string,
  ): HTMLAudioElement | null => {
    if (ref.current) return ref.current
    try {
      const audio = new Audio(src)
      audio.preload = 'auto'
      ref.current = audio
      return audio
    } catch {
      // Audio not supported or file not found — fail silently
      return null
    }
  }

  const playJump = useCallback((): void => {
    const audio = getOrCreate(jumpRef, `${import.meta.env.BASE_URL}assets/jump.wav`)
    if (!audio) return
    // Reset to allow rapid replays on quick keypresses
    audio.currentTime = 0
    audio.play().catch(() => {
      // Autoplay blocked or error — ignore silently
    })
  }, [])

  const playGameOver = useCallback((): void => {
    const audio = getOrCreate(gameOverRef, `${import.meta.env.BASE_URL}assets/game_over.wav`)
    if (!audio) return
    audio.currentTime = 0
    audio.play().catch(() => {
      // Autoplay blocked or error — ignore silently
    })
  }, [])

  return { playJump, playGameOver }
}
