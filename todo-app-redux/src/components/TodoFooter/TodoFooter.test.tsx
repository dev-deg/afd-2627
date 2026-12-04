import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderWithStore } from '../../test/renderWithStore'
import TodoFooter from './TodoFooter'

const todos = [
  { id: 1, text: 'a', completed: false },
  { id: 2, text: 'b', completed: true },
  { id: 3, text: 'c', completed: true },
]

describe('TodoFooter', () => {
  it('shows zero counts and no clear button when empty', () => {
    renderWithStore(<TodoFooter />)
    expect(screen.getByText('Total: 0')).toBeInTheDocument()
    expect(screen.getByText('Active: 0')).toBeInTheDocument()
    expect(screen.getByText('Completed: 0')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Clear Completed' })).not.toBeInTheDocument()
  })

  it('shows total, active and completed counts', () => {
    renderWithStore(<TodoFooter />, { preloadedState: { todos: { items: todos } } })
    expect(screen.getByText('Total: 3')).toBeInTheDocument()
    expect(screen.getByText('Active: 1')).toBeInTheDocument()
    expect(screen.getByText('Completed: 2')).toBeInTheDocument()
  })

  it('hides the clear button when nothing is completed', () => {
    renderWithStore(<TodoFooter />, {
      preloadedState: { todos: { items: [todos[0]] } },
    })
    expect(screen.queryByRole('button', { name: 'Clear Completed' })).not.toBeInTheDocument()
  })

  it('clears completed todos when the button is clicked', async () => {
    const { store } = renderWithStore(<TodoFooter />, {
      preloadedState: { todos: { items: todos } },
    })

    await userEvent.click(screen.getByRole('button', { name: 'Clear Completed' }))

    expect(store.getState().todos.items).toEqual([todos[0]])
    expect(screen.getByText('Total: 1')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Clear Completed' })).not.toBeInTheDocument()
  })
})
