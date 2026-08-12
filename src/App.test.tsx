import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App', () => {
  it('adds a task and updates the remaining counter', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByText('No tasks yet — add your first one above.')).toBeInTheDocument()

    await user.type(screen.getByLabelText('New task'), 'Ship the environment')
    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(screen.getByText('Ship the environment')).toBeInTheDocument()
    expect(screen.getByText('1 task left')).toBeInTheDocument()
  })

  it('completes a task and filters by status', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('New task'), 'Task A')
    await user.click(screen.getByRole('button', { name: 'Add' }))

    const checkbox = screen.getByRole('checkbox')
    await user.click(checkbox)
    expect(screen.getByText('0 tasks left')).toBeInTheDocument()

    await user.click(screen.getByRole('tab', { name: 'Active' }))
    expect(screen.queryByText('Task A')).not.toBeInTheDocument()

    await user.click(screen.getByRole('tab', { name: 'Completed' }))
    expect(screen.getByText('Task A')).toBeInTheDocument()
  })
})
