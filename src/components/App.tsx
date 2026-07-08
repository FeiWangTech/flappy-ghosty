import React, { useCallback, useEffect, useRef } from 'react'
import { useGameState } from '../hooks/useGameState'
import { useGameLoop } from '../hooks/useGameLoop'
import { useAudio } from '../hooks/useAudio'
import { useResponsiveCanvas } from '../hooks/useResponsiveCanvas'
import { StartScreen } from './StartScreen'
import { GameCanvas } from './GameCanvas'
import { GameOverScreen } from './GameOverScreen'
import type { GameAssets } from '../types/types'
import styles from './App.module.css'

/**
 * AppInner — root game orchestrator.
 * Wires together state, game loop, audio, canvas sizing, and keyboard input.
 */
const AppInner: React.FC = () => {
  const { state, dispatch } = useGameState()
  const { playJump, playGameOver } = useAudio()
  const prevScreenRef = useRef(state.screen)
  const assetsRef = useRef<GameAssets>({ ghostyImage: null })

  // Preload Ghosty sprite
  useEffect(() => {
    const img = new Image()
    img.src = `${import.meta.env.BASE_URL}assets/ghosty.png`
    img.onload = (): void => { assetsRef.current = { ghostyImage: img } }
    img.onerror = (): void => { assetsRef.current = { ghostyImage: null } }
  }, [])

  // Responsive canvas — sync viewport size to game state
  const handleResize = useCallback(
    (width: number, height: number): void => {
      dispatch({ type: 'RESIZE', payload: { canvasWidth: width, canvasHeight: height } })
    },
    [dispatch],
  )
  const { canvasRef } = useResponsiveCanvas(handleResize)

  // Play game-over SFX on screen transition
  useEffect(() => {
    if (prevScreenRef.current === 'PLAYING' && state.screen === 'GAME_OVER') {
      playGameOver()
    }
    prevScreenRef.current = state.screen
  }, [state.screen, playGameOver])

  // Game loop tick
  const tick = useCallback(
    (deltaTime: number): void => {
      dispatch({ type: 'TICK', payload: { deltaTime } })
    },
    [dispatch],
  )
  useGameLoop(tick, state.screen === 'PLAYING')

  // Keyboard handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.code !== 'Space') return
      e.preventDefault()
      if (state.screen === 'IDLE') {
        dispatch({ type: 'START_GAME', payload: { canvasWidth: window.innerWidth, canvasHeight: window.innerHeight } })
      } else if (state.screen === 'PLAYING') {
        dispatch({ type: 'JUMP' })
        playJump()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return (): void => window.removeEventListener('keydown', handleKeyDown)
  }, [state.screen, dispatch, playJump])

  const handleStart = useCallback((): void => {
    dispatch({ type: 'START_GAME', payload: { canvasWidth: window.innerWidth, canvasHeight: window.innerHeight } })
  }, [dispatch])

  const handleRestart = useCallback((): void => {
    dispatch({ type: 'RESTART' })
  }, [dispatch])

  return (
    <div className={styles.app} data-testid="app-root">
      {state.screen === 'IDLE' && <StartScreen onStart={handleStart} />}
      {(state.screen === 'PLAYING' || state.screen === 'GAME_OVER') && (
        <GameCanvas state={state} canvasRef={canvasRef} assets={assetsRef.current} />
      )}
      {state.screen === 'GAME_OVER' && (
        <GameOverScreen score={state.score} highScore={state.highScore} onRestart={handleRestart} />
      )}
    </div>
  )
}

/**
 * ErrorBoundary — catches unhandled render errors (SECURITY-15).
 * Shows a safe generic message; never exposes internals to the user.
 */
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true }
  }

  override componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('[Flappy Kiro] Unhandled error:', error.message, info.componentStack)
  }

  override render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div style={{ color: '#e2d9f3', textAlign: 'center', padding: '2rem' }}>
          <h1>Something went wrong.</h1>
          <p>Please refresh the page to restart.</p>
        </div>
      )
    }
    return this.props.children
  }
}

const App: React.FC = () => (
  <ErrorBoundary>
    <AppInner />
  </ErrorBoundary>
)

export default App
