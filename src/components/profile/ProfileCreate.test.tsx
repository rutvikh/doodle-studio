import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ProfileCreate } from './ProfileCreate'

describe('ProfileCreate', () => {
  it('renders name input', () => {
    render(<ProfileCreate onCreated={vi.fn()} onCancel={vi.fn()} />)
    expect(screen.getByPlaceholderText('Enter your name...')).toBeDefined()
  })

  it('renders age group buttons', () => {
    render(<ProfileCreate onCreated={vi.fn()} onCancel={vi.fn()} />)
    expect(screen.getByText('🌱 Ages 4–7')).toBeDefined()
    expect(screen.getByText('⭐ Ages 8–12')).toBeDefined()
  })

  it('renders avatar picker', () => {
    render(<ProfileCreate onCreated={vi.fn()} onCancel={vi.fn()} />)
    // Check at least one avatar emoji is rendered
    expect(screen.getByText('🐱')).toBeDefined()
  })

  it('calls onCreated with name, ageGroup, and avatar on submit', () => {
    const onCreated = vi.fn()
    render(<ProfileCreate onCreated={onCreated} onCancel={vi.fn()} />)

    // Enter name
    const nameInput = screen.getByPlaceholderText('Enter your name...')
    fireEvent.change(nameInput, { target: { value: 'TestKid' } })

    // Click older age group
    fireEvent.click(screen.getByText('⭐ Ages 8–12'))

    // Submit
    fireEvent.click(screen.getByText("Let's Paint! 🎨"))

    expect(onCreated).toHaveBeenCalledWith('TestKid', 'older', expect.any(String))
  })

  it('does not call onCreated when name is empty', () => {
    const onCreated = vi.fn()
    render(<ProfileCreate onCreated={onCreated} onCancel={vi.fn()} />)
    fireEvent.click(screen.getByText("Let's Paint! 🎨"))
    expect(onCreated).not.toHaveBeenCalled()
  })

  it('calls onCancel when Cancel is clicked', () => {
    const onCancel = vi.fn()
    render(<ProfileCreate onCreated={vi.fn()} onCancel={onCancel} />)
    fireEvent.click(screen.getByText('Cancel'))
    expect(onCancel).toHaveBeenCalled()
  })
})
