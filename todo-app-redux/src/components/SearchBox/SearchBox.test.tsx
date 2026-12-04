import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import SearchBox from './SearchBox'

describe('SearchBox', () => {
  it('renders the value and placeholder', () => {
    render(<SearchBox value="milk" onChange={vi.fn()} isStale={false} />)
    expect(screen.getByPlaceholderText('Search todos...')).toHaveValue('milk')
  })

  it('calls onChange with the typed text', async () => {
    const onChange = vi.fn()
    render(<SearchBox value="" onChange={onChange} isStale={false} />)
    await userEvent.type(screen.getByPlaceholderText('Search todos...'), 'a')
    expect(onChange).toHaveBeenCalledWith('a')
  })

  it('shows the stale flag only when isStale is true', () => {
    const { rerender } = render(<SearchBox value="" onChange={vi.fn()} isStale={false} />)
    expect(screen.queryByText(/results catching up/i)).not.toBeInTheDocument()

    rerender(<SearchBox value="" onChange={vi.fn()} isStale />)
    expect(screen.getByText(/results catching up/i)).toBeInTheDocument()
  })

  it('shows the render count badge', () => {
    render(<SearchBox value="" onChange={vi.fn()} isStale={false} />)
    expect(screen.getByText('1')).toBeInTheDocument()
  })
})
