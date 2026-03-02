import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ProfileSelect } from './ProfileSelect'
import { useProfileStore, createNewProfile } from '@/store/profileStore'

const mockSwitchProfile = vi.fn()
const mockCreateProfile = vi.fn()

vi.mock('@/hooks/useProfile', () => ({
  useProfile: () => ({
    profiles: useProfileStore.getState().profiles,
    activeProfile: useProfileStore.getState().activeProfile,
    createProfile: mockCreateProfile,
    switchProfile: mockSwitchProfile,
  }),
}))

beforeEach(() => {
  mockSwitchProfile.mockClear()
  mockCreateProfile.mockClear()
  useProfileStore.setState({ profiles: [], activeProfileId: null, activeProfile: null })
})

describe('ProfileSelect', () => {
  it('renders the app title', () => {
    render(<ProfileSelect />)
    expect(screen.getByText('Doodle Studio')).toBeDefined()
  })

  it('renders "New Painter" button', () => {
    render(<ProfileSelect />)
    expect(screen.getByText('New Painter')).toBeDefined()
  })

  it('opens create form when "New Painter" is clicked', () => {
    render(<ProfileSelect />)
    const btn = screen.getByText('New Painter')
    fireEvent.click(btn)
    expect(screen.getByText('Create Profile')).toBeDefined()
  })

  it('renders existing profiles from the store', () => {
    const p = createNewProfile('Alice', 'young', '🐱')
    useProfileStore.setState({ profiles: [p], activeProfileId: null, activeProfile: null })
    render(<ProfileSelect />)
    expect(screen.getByText('Alice')).toBeDefined()
  })
})
