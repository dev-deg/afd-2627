import { describe, expect, it } from 'vitest'
import { store } from './store'
import { filterChanged } from './filterSlice'
import { todoAdded } from './todosSlice'

describe('store', () => {
  it('combines the todos and filter reducers', () => {
    expect(store.getState()).toEqual({ todos: { items: [] }, filter: 'all' })
  })

  it('handles dispatched actions and notifies subscribers', () => {
    let calls = 0
    const unsubscribe = store.subscribe(() => {
      calls += 1
    })

    store.dispatch(todoAdded('hello'))
    store.dispatch(filterChanged('completed'))
    unsubscribe()

    expect(calls).toBe(2)
    expect(store.getState().todos.items[0].text).toBe('hello')
    expect(store.getState().filter).toBe('completed')
  })
})
