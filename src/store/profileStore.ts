import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Profile, AgeGroup } from '@/types'
import { lsGet } from '@/utils/storageUtils'

interface ProfileState {
  profiles: Profile[]
  activeProfileId: string | null
  activeProfile: Profile | null

  addProfile: (profile: Profile) => void
  updateProfile: (id: string, updates: Partial<Profile>) => void
  deleteProfile: (id: string) => void
  setActiveProfile: (id: string) => void
  getProfile: (id: string) => Profile | undefined
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set, get) => ({
      profiles: [],
      activeProfileId: null,
      activeProfile: null,

      addProfile: (profile) =>
        set(state => ({
          profiles: [...state.profiles, profile],
        })),

      updateProfile: (id, updates) =>
        set(state => ({
          profiles: state.profiles.map(p => p.id === id ? { ...p, ...updates } : p),
          activeProfile: state.activeProfileId === id
            ? { ...state.activeProfile!, ...updates }
            : state.activeProfile,
        })),

      deleteProfile: (id) =>
        set(state => ({
          profiles: state.profiles.filter(p => p.id !== id),
          activeProfileId: state.activeProfileId === id ? null : state.activeProfileId,
          activeProfile: state.activeProfileId === id ? null : state.activeProfile,
        })),

      setActiveProfile: (id) => {
        const profile = get().profiles.find(p => p.id === id) ?? null
        set({ activeProfileId: id, activeProfile: profile })
      },

      getProfile: (id) => get().profiles.find(p => p.id === id),
    }),
    { name: 'doodle-studio-profiles' }
  )
)

export function createNewProfile(name: string, ageGroup: AgeGroup, avatarEmoji: string): Profile {
  return {
    id: `profile-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    name,
    ageGroup,
    avatarEmoji,
    createdAt: Date.now(),
    lastActiveAt: Date.now(),
    settings: {
      defaultPaintType: ageGroup === 'young' ? 'crayon' : 'acrylic',
      defaultSurface: 'paper',
      soundEnabled: true,
      preferredMode: 'freestyle',
    },
  }
}
