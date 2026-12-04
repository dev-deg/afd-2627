import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithStore } from '../../test/renderWithStore'
import TodoList from './TodoList'

const items = [
  { id: 1, text: 'active todo', completed: false },
  { id: 2, text: 'done todo', completed: true },
]

describe('TodoList', () => {
  it('shows a placeholder when there are no todos', () => {
    renderWithStore(<TodoList />)
    expect(screen.getByText('No Todos yet!')).toBeInTheDocument()
  })

  it('renders all todos with the "all" filter', () => {
    renderWithStore(<TodoList />, { preloadedState: { todos: { items }, filter: 'all' } })
    expect(screen.getByText('active todo')).toBeInTheDocument()
    expect(screen.getByText('done todo')).toBeInTheDocument()
  })

  it('renders only active todos with the "active" filter', () => {
    renderWithStore(<TodoList />, { preloadedState: { todos: { items }, filter: 'active' } })
    expect(screen.getByText('active todo')).toBeInTheDocument()
    expect(screen.queryByText('done todo')).not.toBeInTheDocument()
  })

  it('renders only completed todos with the "completed" filter', () => {
    renderWithStore(<TodoList />, { preloadedState: { todos: { items }, filter: 'completed' } })
    expect(screen.queryByText('active todo')).not.toBeInTheDocument()
    expect(screen.getByText('done todo')).toBeInTheDocument()
  })

  it('shows the placeholder when the filter matches nothing', () => {
    renderWithStore(<TodoList />, {
      preloadedState: { todos: { items: [items[0]] }, filter: 'completed' },
    })
    expect(screen.getByText('No Todos yet!')).toBeInTheDocument()
  })
})
