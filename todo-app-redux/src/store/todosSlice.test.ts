import { afterEach, describe, expect, it, vi } from 'vitest'
import reducer, {
  completedCleared,
  todoAdded,
  todoDeleted,
  todoEdited,
  todoToggled,
  type TodosState,
} from './todosSlice'

const state: TodosState = {
  items: [
    { id: 1, text: 'one', completed: false },
    { id: 2, text: 'two', completed: true },
  ],
}

describe('todosSlice', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('returns the initial state', () => {
    expect(reducer(undefined, { type: 'unknown' })).toEqual({ items: [] })
  })

  it('todoAdded prepares a payload with id, text and completed=false', () => {
    vi.spyOn(Date, 'now').mockReturnValue(123)
    expect(todoAdded('buy milk')).toEqual({
      type: 'todos/todoAdded',
      payload: { id: 123, text: 'buy milk', completed: false },
    })
  })

  it('todoAdded appends the todo', () => {
    vi.spyOn(Date, 'now').mockReturnValue(99)
    const next = reducer(state, todoAdded('three'))
    expect(next.items).toHaveLength(3)
    expect(next.items[2]).toEqual({ id: 99, text: 'three', completed: false })
  })

  it('todoDeleted removes the matching todo', () => {
    const next = reducer(state, todoDeleted(1))
    expect(next.items.map((t) => t.id)).toEqual([2])
  })

  it('todoDeleted with unknown id leaves items unchanged', () => {
    expect(reducer(state, todoDeleted(42)).items).toHaveLength(2)
  })

  it('todoToggled flips completed', () => {
    const next = reducer(state, todoToggled(1))
    expect(next.items[0].completed).toBe(true)
    expect(reducer(next, todoToggled(1)).items[0].completed).toBe(false)
  })

  it('todoToggled with unknown id is a no-op', () => {
    expect(reducer(state, todoToggled(42))).toEqual(state)
  })

  it('todoEdited updates the text', () => {
    const next = reducer(state, todoEdited({ id: 2, newText: 'changed' }))
    expect(next.items[1].text).toBe('changed')
  })

  it('todoEdited with unknown id is a no-op', () => {
    expect(reducer(state, todoEdited({ id: 42, newText: 'x' }))).toEqual(state)
  })

  it('completedCleared removes only completed todos', () => {
    const next = reducer(state, completedCleared())
    expect(next.items).toEqual([{ id: 1, text: 'one', completed: false }])
  })

  it('does not mutate the previous state', () => {
    reducer(state, todoToggled(1))
    expect(state.items[0].completed).toBe(false)
  })
})
