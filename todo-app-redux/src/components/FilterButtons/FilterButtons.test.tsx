import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderWithStore } from '../../test/renderWithStore'
import FilterButtons from './FilterButtons'

describe('FilterButtons', () => {
  it('renders All, Active and Completed buttons with All active by default', () => {
    renderWithStore(<FilterButtons />)
    expect(screen.getByRole('button', { name: 'All' })).toHaveClass('active')
    expect(screen.getByRole('button', { name: 'Active' })).not.toHaveClass('active')
    expect(screen.getByRole('button', { name: 'Completed' })).not.toHaveClass('active')
  })

  it.each([
    ['Active', 'active'],
    ['Completed', 'completed'],
    ['All', 'all'],
  ] as const)('clicking %s sets the filter to %s', async (label, filter) => {
    const { store } = renderWithStore(<FilterButtons />, {
      preloadedState: { filter: filter === 'all' ? 'completed' : 'all' },
    })

    await userEvent.click(screen.getByRole('button', { name: label }))

    expect(store.getState().filter).toBe(filter)
    expect(screen.getByRole('button', { name: label })).toHaveClass('active')
  })
})
