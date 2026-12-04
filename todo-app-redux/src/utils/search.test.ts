import { describe, expect, it } from 'vitest'
import { matchesSearch } from './search'

describe('matchesSearch', () => {
  it('matches everything for an empty query', () => {
    expect(matchesSearch('anything', '')).toBe(true)
  })

  it('matches substrings', () => {
    expect(matchesSearch('Buy some milk', 'some')).toBe(true)
  })

  it('is case-insensitive', () => {
    expect(matchesSearch('Buy Milk', 'bUY')).toBe(true)
    expect(matchesSearch('buy milk', 'MILK')).toBe(true)
  })

  it('returns false when the query is not contained in the text', () => {
    expect(matchesSearch('Buy milk', 'bread')).toBe(false)
  })
})
