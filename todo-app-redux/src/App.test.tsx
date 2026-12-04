import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderWithStore } from './test/renderWithStore'
import TodoApp from './App'

describe('TodoApp', () => {
  it('renders the title, form, filters, list and footer', () => {
    renderWithStore(<TodoApp />)
    expect(screen.getByRole('heading', { name: 'My Awesome Todo App' })).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter a new todo..')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'All' })).toBeInTheDocument()
    expect(screen.getByText('No Todos yet!')).toBeInTheDocument()
    expect(screen.getByText('Total: 0')).toBeInTheDocument()
  })

  it('supports adding, completing, filtering and clearing todos', async () => {
    renderWithStore(<TodoApp />, {
      preloadedState: {
        todos: {
          items: [
            { id: 1, text: 'first', completed: false },
            { id: 2, text: 'second', completed: false },
          ],
        },
      },
    })

    await userEvent.type(screen.getByPlaceholderText('Enter a new todo..'), 'third{Enter}')
    expect(screen.getByText('third')).toBeInTheDocument()
    expect(screen.getByText('Total: 3')).toBeInTheDocument()

    await userEvent.click(screen.getAllByRole('checkbox')[0])
    expect(screen.getByText('Completed: 1')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Completed' }))
    expect(screen.getByText('first')).toBeInTheDocument()
    expect(screen.queryByText('second')).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Clear Completed' }))
    await userEvent.click(screen.getByRole('button', { name: 'All' }))
    expect(screen.queryByText('first')).not.toBeInTheDocument()
    expect(screen.getByText('Total: 2')).toBeInTheDocument()
  })
})
