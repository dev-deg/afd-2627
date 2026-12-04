import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import RenderBadge from './RenderBadge'

describe('RenderBadge', () => {
  it('shows the count', () => {
    render(<RenderBadge count={3} />)
    expect(screen.getByText('3')).toBeInTheDocument()
  })

  it('is not noisy at or below the default threshold of 10', () => {
    render(<RenderBadge count={10} />)
    expect(screen.getByText('10')).not.toHaveClass('noisy')
  })

  it('is noisy above the default threshold', () => {
    render(<RenderBadge count={11} />)
    expect(screen.getByText('11')).toHaveClass('noisy')
  })

  it('respects a custom noisyAfter threshold', () => {
    render(<RenderBadge count={6} noisyAfter={5} />)
    expect(screen.getByText('6')).toHaveClass('noisy')
  })
})
