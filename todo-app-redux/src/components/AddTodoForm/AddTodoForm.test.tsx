import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderWithStore } from '../../test/renderWithStore'
import AddTodoForm from './AddTodoForm'

describe('AddTodoForm', () => {
  it('renders an input and an Add button', () => {
    renderWithStore(<AddTodoForm />)
    expect(screen.getByPlaceholderText('Enter a new todo..')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument()
  })

  it('dispatches todoAdded and clears the input on submit', async () => {
    const { store } = renderWithStore(<AddTodoForm />)
    const input = screen.getByPlaceholderText('Enter a new todo..')

    await userEvent.type(input, 'Buy milk')
    await userEvent.click(screen.getByRole('button', { name: 'Add' }))

    const items = store.getState().todos.items
    expect(items).toHaveLength(1)
    expect(items[0]).toMatchObject({ text: 'Buy milk', completed: false })
    expect(input).toHaveValue('')
  })

  it('submits with the Enter key', async () => {
    const { store } = renderWithStore(<AddTodoForm />)
    await userEvent.type(screen.getByPlaceholderText('Enter a new todo..'), 'Walk dog{Enter}')
    expect(store.getState().todos.items[0].text).toBe('Walk dog')
  })

  it('does not add an empty todo', async () => {
    const { store } = renderWithStore(<AddTodoForm />)
    await userEvent.click(screen.getByRole('button', { name: 'Add' }))
    expect(store.getState().todos.items).toHaveLength(0)
  })

  it('does not add a whitespace-only todo', async () => {
    const { store } = renderWithStore(<AddTodoForm />)
    await userEvent.type(screen.getByPlaceholderText('Enter a new todo..'), '   {Enter}')
    expect(store.getState().todos.items).toHaveLength(0)
  })
})
