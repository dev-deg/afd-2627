import { configureStore } from '@reduxjs/toolkit'
import { render } from '@testing-library/react'
import type { ReactElement } from 'react'
import { Provider } from 'react-redux'
import filterReducer from '../store/filterSlice'
import todosReducer from '../store/todosSlice'
import type { RootState } from '../store/store'

export const makeStore = (preloadedState?: Partial<RootState>) =>
  configureStore({
    reducer: { todos: todosReducer, filter: filterReducer },
    preloadedState,
  })

export type TestStore = ReturnType<typeof makeStore>

export const renderWithStore = (
  ui: ReactElement,
  options: { preloadedState?: Partial<RootState>; store?: TestStore } = {},
) => {
  const store = options.store ?? makeStore(options.preloadedState)
  return { store, ...render(<Provider store={store}>{ui}</Provider>) }
}
