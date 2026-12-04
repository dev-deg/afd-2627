import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import DevBar from './DevBar'

describe('DevBar', () => {
  const setup = () => {
    const props = { onSeed: vi.fn(), onReset: vi.fn(), onAddTwo: vi.fn() }
    const view = render(<DevBar {...props} />)
    return { props, ...view }
  }

  it('renders the render count badge', () => {
    setup()
    expect(screen.getByText('1')).toBeInTheDocument()
  })

  it.each([
    ['100', 100],
    ['1,000', 1000],
    ['5,000', 5000],
  ])('seeds %s todos', async (label, amount) => {
    const { props } = setup()
    await userEvent.click(screen.getByRole('button', { name: label }))
    expect(props.onSeed).toHaveBeenCalledWith(amount)
  })

  it('calls onAddTwo', async () => {
    const { props } = setup()
    await userEvent.click(screen.getByRole('button', { name: 'Add 2 at once' }))
    expect(props.onAddTwo).toHaveBeenCalledTimes(1)
  })

  it('calls onReset', async () => {
    const { props } = setup()
    await userEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(props.onReset).toHaveBeenCalledTimes(1)
  })
})
