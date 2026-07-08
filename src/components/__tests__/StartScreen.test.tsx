import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { StartScreen } from '../StartScreen'

describe('StartScreen', () => {
  it('renders the game title', () => {
    render(<StartScreen onStart={vi.fn()} />)
    expect(screen.getByTestId('start-screen-title')).toHaveTextContent('Flappy Kiro')
  })

  it('renders the start button', () => {
    render(<StartScreen onStart={vi.fn()} />)
    expect(screen.getByTestId('start-screen-button')).toBeInTheDocument()
  })

  it('renders the Ghosty sprite', () => {
    render(<StartScreen onStart={vi.fn()} />)
    expect(screen.getByTestId('start-screen-ghosty')).toBeInTheDocument()
  })

  it('calls onStart when button is clicked', async () => {
    const onStart = vi.fn()
    render(<StartScreen onStart={onStart} />)
    await userEvent.click(screen.getByTestId('start-screen-button'))
    expect(onStart).toHaveBeenCalledOnce()
  })

  it('has correct data-testid on container', () => {
    render(<StartScreen onStart={vi.fn()} />)
    expect(screen.getByTestId('start-screen')).toBeInTheDocument()
  })
})
