import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

// Mock requestAnimationFrame for tests
beforeEach(() => {
  vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
    setTimeout(() => cb(performance.now()), 16)
    return 0
  })
  vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined)
})

describe('App', () => {
  it('renders the start screen on initial load', () => {
    render(<App />)
    expect(screen.getByTestId('start-screen')).toBeInTheDocument()
  })

  it('shows game canvas after clicking start', async () => {
    render(<App />)
    await userEvent.click(screen.getByTestId('start-screen-button'))
    expect(screen.getByTestId('game-canvas')).toBeInTheDocument()
    expect(screen.queryByTestId('start-screen')).not.toBeInTheDocument()
  })

  it('renders app root with correct testid', () => {
    render(<App />)
    expect(screen.getByTestId('app-root')).toBeInTheDocument()
  })
})
