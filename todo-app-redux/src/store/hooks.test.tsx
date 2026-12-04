import { renderHook } from '@testing-library/react'
import { Provider } from 'react-redux'
import type { ReactNode } from 'react'
import { describe, expect, it } from 'vitest'
import { useAppDispatch, useAppSelector } from './hooks'
import { makeStore } from '../test/renderWithStore'
import { filterChanged } from './filterSlice'

describe('typed hooks', () => {
  it('useAppSelector reads from the store and useAppDispatch dispatches', () => {
    const store = makeStore()
    const wrapper = ({ children }: { children: ReactNode }) => (
      <Provider store={store}>{children}</Provider>
    )

    const { result } = renderHook(
      () => ({
        filter: useAppSelector((s) => s.filter),
        dispatch: useAppDispatch(),
      }),
      { wrapper },
    )

    expect(result.current.filter).toBe('all')
    result.current.dispatch(filterChanged('active'))
    expect(store.getState().filter).toBe('active')
  })
})
