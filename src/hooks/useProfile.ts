import { useCallback } from 'react'
import { useProfileStore, createNewProfile } from '@/store/profileStore'
import type { AgeGroup } from '@/types'

export function useProfile() {
  const store = useProfileStore()

  const createProfile = useCallback((name: string, ageGroup: AgeGroup, avatarEmoji: string) => {
    const profile = createNewProfile(name, ageGroup, avatarEmoji)
    store.addProfile(profile)
    store.setActiveProfile(profile.id)
    return profile
  }, [store])

  const switchProfile = useCallback((id: string) => {
    store.setActiveProfile(id)
  }, [store])

  return {
    profiles: store.profiles,
    activeProfile: store.activeProfile,
    createProfile,
    switchProfile,
    deleteProfile: store.deleteProfile,
    updateProfile: store.updateProfile,
  }
}
