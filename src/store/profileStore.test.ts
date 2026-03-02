import { describe, it, expect, beforeEach } from 'vitest'
import { useProfileStore, createNewProfile } from './profileStore'

// Reset store state between tests
beforeEach(() => {
  useProfileStore.setState({
    profiles: [],
    activeProfileId: null,
    activeProfile: null,
  })
})

describe('createNewProfile', () => {
  it('creates profile with correct name', () => {
    const p = createNewProfile('Alice', 'young', '🐱')
    expect(p.name).toBe('Alice')
    expect(p.ageGroup).toBe('young')
    expect(p.avatarEmoji).toBe('🐱')
  })

  it('generates unique ids', () => {
    const p1 = createNewProfile('A', 'young', '🐱')
    const p2 = createNewProfile('B', 'older', '🐶')
    expect(p1.id).not.toBe(p2.id)
  })

  it('sets defaultPaintType to crayon for young', () => {
    const p = createNewProfile('Kid', 'young', '🐱')
    expect(p.settings.defaultPaintType).toBe('crayon')
  })

  it('sets defaultPaintType to acrylic for older', () => {
    const p = createNewProfile('Teen', 'older', '🐶')
    expect(p.settings.defaultPaintType).toBe('acrylic')
  })
})

describe('profileStore.addProfile', () => {
  it('adds a profile to the store', () => {
    const p = createNewProfile('Alice', 'young', '🐱')
    useProfileStore.getState().addProfile(p)
    expect(useProfileStore.getState().profiles).toHaveLength(1)
    expect(useProfileStore.getState().profiles[0].name).toBe('Alice')
  })
})

describe('profileStore.updateProfile', () => {
  it('updates profile fields', () => {
    const p = createNewProfile('Alice', 'young', '🐱')
    useProfileStore.getState().addProfile(p)
    useProfileStore.getState().updateProfile(p.id, { name: 'Updated Alice' })
    expect(useProfileStore.getState().profiles[0].name).toBe('Updated Alice')
  })
})

describe('profileStore.deleteProfile', () => {
  it('removes profile from store', () => {
    const p = createNewProfile('Alice', 'young', '🐱')
    useProfileStore.getState().addProfile(p)
    useProfileStore.getState().deleteProfile(p.id)
    expect(useProfileStore.getState().profiles).toHaveLength(0)
  })

  it('clears active profile if deleted', () => {
    const p = createNewProfile('Alice', 'young', '🐱')
    useProfileStore.getState().addProfile(p)
    useProfileStore.getState().setActiveProfile(p.id)
    useProfileStore.getState().deleteProfile(p.id)
    expect(useProfileStore.getState().activeProfileId).toBeNull()
    expect(useProfileStore.getState().activeProfile).toBeNull()
  })
})

describe('profileStore.setActiveProfile', () => {
  it('sets the active profile', () => {
    const p = createNewProfile('Bob', 'older', '🐶')
    useProfileStore.getState().addProfile(p)
    useProfileStore.getState().setActiveProfile(p.id)
    expect(useProfileStore.getState().activeProfileId).toBe(p.id)
    expect(useProfileStore.getState().activeProfile?.name).toBe('Bob')
  })

  it('returns null for unknown id', () => {
    useProfileStore.getState().setActiveProfile('nonexistent')
    expect(useProfileStore.getState().activeProfile).toBeNull()
  })
})
