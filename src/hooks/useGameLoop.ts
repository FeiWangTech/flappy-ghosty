import { useEffect, useRef } from 'react'
import { MAX_DELTA_TIME_MS } from '../constants/config'

/**
 * useGameLoop — manages the requestAnimationFrame lifecycle.
 *
 * - Starts the loop when `active` is true
 * - Stops and cleans up when `active` becomes false or component unmounts
 * - Calls `tick(deltaTime)` each frame, where deltaTime is in seconds
 * - Clamps deltaTime to MAX_DELTA_TIME_MS to prevent physics jumps on tab refocus
 */
export function useGameLoop(tick: (deltaTime: number) => void, active: boolean): void {
  const tickRef = useRef(tick)
  const rafRef = useRef<number | null>(null)
  const lastTimeRef = useRef<number | null>(null)

  // Keep tickRef current without restarting the loop
  useEffect(() => {
    tickRef.current = tick
  }, [tick])

  useEffect(() => {
    if (!active) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
        lastTimeRef.current = null
      }
      return
    }

    const loop = (timestamp: number): void => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = timestamp
      }

      const rawDelta = (timestamp - lastTimeRef.current) / 1000
      const deltaTime = Math.min(rawDelta, MAX_DELTA_TIME_MS / 1000)
      lastTimeRef.current = timestamp

      tickRef.current(deltaTime)
      rafRef.current = requestAnimationFrame(loop)
    }

    rafRef.current = requestAnimationFrame(loop)

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
        lastTimeRef.current = null
      }
    }
  }, [active])
}
