import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import useRenderCount from './useRenderCount'

describe('useRenderCount', () => {
  it('starts at 1 and increments on every re-render', () => {
    const { result, rerender } = renderHook(() => useRenderCount())
    expect(result.current).toBe(1)
    rerender()
    expect(result.current).toBe(2)
    rerender()
    expect(result.current).toBe(3)
  })
})
