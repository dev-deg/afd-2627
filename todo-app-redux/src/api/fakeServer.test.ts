import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { FAILURE_RATE, LATENCY_MS, SaveFailedError, saveTodoServer } from './fakeServer'

const todo = { id: 1, text: 'test', completed: false }

describe('fakeServer', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('SaveFailedError has the correct name and message', () => {
    const error = new SaveFailedError('boom')
    expect(error).toBeInstanceOf(Error)
    expect(error.name).toBe('SaveFailedError')
    expect(error.message).toBe('boom')
  })

  it('resolves with the todo after the latency when the random roll succeeds', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(FAILURE_RATE)
    const promise = saveTodoServer(todo)
    await vi.advanceTimersByTimeAsync(LATENCY_MS)
    await expect(promise).resolves.toEqual(todo)
  })

  it('rejects with SaveFailedError when the random roll is below the failure rate', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0)
    const promise = saveTodoServer(todo)
    const assertion = expect(promise).rejects.toBeInstanceOf(SaveFailedError)
    await vi.advanceTimersByTimeAsync(LATENCY_MS)
    await assertion
  })

  it('does not settle before the latency has elapsed', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(1)
    const onSettled = vi.fn()
    saveTodoServer(todo).then(onSettled, onSettled)
    await vi.advanceTimersByTimeAsync(LATENCY_MS - 1)
    expect(onSettled).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(1)
    expect(onSettled).toHaveBeenCalledWith(todo)
  })
})
