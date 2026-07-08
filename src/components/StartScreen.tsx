import React from 'react'
import styles from './StartScreen.module.css'

interface StartScreenProps {
  onStart: () => void
}

/**
 * StartScreen — shown when game is in IDLE state.
 * Displays title, Ghosty decoration, and start prompt.
 */
export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className={styles.container} data-testid="start-screen">
      <div className={styles.content}>
        <img
          src={`${import.meta.env.BASE_URL}assets/ghosty.png`}
          alt="Ghosty the ghost"
          className={styles.ghosty}
          data-testid="start-screen-ghosty"
        />
        <h1 className={styles.title} data-testid="start-screen-title">
          Flappy Kiro
        </h1>
        <p className={styles.subtitle}>Guide Ghosty through the haunted walls</p>
        <button
          className={styles.startButton}
          onClick={onStart}
          data-testid="start-screen-button"
          type="button"
        >
          Press <kbd>Space</kbd> or tap to start
        </button>
      </div>
    </div>
  )
}
