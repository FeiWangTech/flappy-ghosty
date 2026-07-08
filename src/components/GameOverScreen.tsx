import React from 'react'
import styles from './GameOverScreen.module.css'

interface GameOverScreenProps {
  score: number
  highScore: number
  onRestart: () => void
}

/**
 * GameOverScreen — overlay shown when game is in GAME_OVER state.
 * Displays final score, session high score, and a restart button.
 */
export const GameOverScreen: React.FC<GameOverScreenProps> = ({
  score,
  highScore,
  onRestart,
}) => {
  return (
    <div className={styles.overlay} data-testid="game-over-screen">
      <div className={styles.panel}>
        <h2 className={styles.title} data-testid="game-over-title">
          Game Over
        </h2>
        <div className={styles.scores}>
          <p className={styles.score} data-testid="game-over-score">
            Score: <span>{score}</span>
          </p>
          <p className={styles.highScore} data-testid="game-over-high-score">
            Best: <span>{highScore}</span>
          </p>
        </div>
        <button
          className={styles.restartButton}
          onClick={onRestart}
          data-testid="game-over-restart-button"
          type="button"
          autoFocus
        >
          Restart
        </button>
      </div>
    </div>
  )
}
