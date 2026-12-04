import { describe, expect, it } from 'vitest'
import reducer, { filterChanged } from './filterSlice'

describe('filterSlice', () => {
  it('defaults to "all"', () => {
    expect(reducer(undefined, { type: 'unknown' })).toBe('all')
  })

  it.each(['all', 'active', 'completed'] as const)(
    'filterChanged sets the filter to %s',
    (filter) => {
      expect(reducer('all', filterChanged(filter))).toBe(filter)
    },
  )
})
