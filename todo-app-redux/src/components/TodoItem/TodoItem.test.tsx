import { fireEvent, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderWithStore } from '../../test/renderWithStore'
import TodoItem from './TodoItem'

const todo = { id: 1, text: 'Buy milk', completed: false }

const setup = (t = todo) =>
  renderWithStore(<TodoItem todo={t} />, { preloadedState: { todos: { items: [t] } } })

describe('TodoItem', () => {
  it('renders the text and an unchecked checkbox', () => {
    setup()
    expect(screen.getByText('Buy milk')).toBeInTheDocument()
    expect(screen.getByRole('checkbox')).not.toBeChecked()
    expect(screen.getByText('Buy milk')).not.toHaveClass('completedText')
  })

  it('renders completed todos checked with completed styling', () => {
    setup({ ...todo, completed: true })
    expect(screen.getByRole('checkbox')).toBeChecked()
    expect(screen.getByText('Buy milk')).toHaveClass('completedText')
  })

  it('toggles the todo when the checkbox is clicked', async () => {
    const { store } = setup()
    await userEvent.click(screen.getByRole('checkbox'))
    expect(store.getState().todos.items[0].completed).toBe(true)
  })

  it('deletes the todo when Delete is clicked', async () => {
    const { store } = setup()
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }))
    expect(store.getState().todos.items).toHaveLength(0)
  })

  it('enters edit mode on double click', async () => {
    setup()
    await userEvent.dblClick(screen.getByText('Buy milk'))
    expect(screen.getByRole('textbox')).toHaveValue('Buy milk')
  })

  it('saves the edit on Enter', async () => {
    const { store } = setup()
    await userEvent.dblClick(screen.getByText('Buy milk'))
    const input = screen.getByRole('textbox')
    await userEvent.clear(input)
    await userEvent.type(input, 'Buy bread{Enter}')

    expect(store.getState().todos.items[0].text).toBe('Buy bread')
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })

  it('does not save an empty edit', async () => {
    const { store } = setup()
    await userEvent.dblClick(screen.getByText('Buy milk'))
    const input = screen.getByRole('textbox')
    await userEvent.clear(input)
    await userEvent.type(input, '   {Enter}')

    expect(store.getState().todos.items[0].text).toBe('Buy milk')
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })

  it('cancels the edit on Escape', async () => {
    const { store } = setup()
    await userEvent.dblClick(screen.getByText('Buy milk'))
    await userEvent.type(screen.getByRole('textbox'), ' extra{Escape}')

    expect(store.getState().todos.items[0].text).toBe('Buy milk')
    expect(screen.getByText('Buy milk')).toBeInTheDocument()
  })

  it('leaves edit mode without saving on blur', async () => {
    const { store } = setup()
    await userEvent.dblClick(screen.getByText('Buy milk'))
    const input = screen.getByRole('textbox')
    await userEvent.type(input, ' extra')
    fireEvent.blur(input)

    expect(store.getState().todos.items[0].text).toBe('Buy milk')
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })

  it('ignores other keys while editing', async () => {
    setup()
    await userEvent.dblClick(screen.getByText('Buy milk'))
    await userEvent.type(screen.getByRole('textbox'), 'x')
    expect(screen.getByRole('textbox')).toHaveValue('Buy milkx')
  })
})
