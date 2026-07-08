import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { GameOverScreen } from '../GameOverScreen'

describe('GameOverScreen', () => {
  it('renders Game Over title', () => {
    render(<GameOverScreen score={5} highScore={10} onRestart={vi.fn()} />)
    expect(screen.getByTestId('game-over-title')).toHaveTextContent('Game Over')
  })

  it('displays the final score', () => {
    render(<GameOverScreen score={7} highScore={10} onRestart={vi.fn()} />)
    expect(screen.getByTestId('game-over-score')).toHaveTextContent('7')
  })

  it('displays the high score', () => {
    render(<GameOverScreen score={5} highScore={12} onRestart={vi.fn()} />)
    expect(screen.getByTestId('game-over-high-score')).toHaveTextContent('12')
  })

  it('renders the restart button', () => {
    render(<GameOverScreen score={0} highScore={0} onRestart={vi.fn()} />)
    expect(screen.getByTestId('game-over-restart-button')).toBeInTheDocument()
  })

  it('calls onRestart when restart button is clicked', async () => {
    const onRestart = vi.fn()
    render(<GameOverScreen score={3} highScore={5} onRestart={onRestart} />)
    await userEvent.click(screen.getByTestId('game-over-restart-button'))
    expect(onRestart).toHaveBeenCalledOnce()
  })

  it('shows score of 0 correctly', () => {
    render(<GameOverScreen score={0} highScore={0} onRestart={vi.fn()} />)
    expect(screen.getByTestId('game-over-score')).toHaveTextContent('0')
  })
})
