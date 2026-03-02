import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AgeGroup } from '@/types'

interface SettingsState {
  audioEnabled: boolean
  animationsEnabled: boolean
  ageGroupOverride: AgeGroup | null
  canvasBackground: string

  setAudio: (enabled: boolean) => void
  setAnimations: (enabled: boolean) => void
  setAgeGroupOverride: (group: AgeGroup | null) => void
  setCanvasBackground: (color: string) => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      audioEnabled: true,
      animationsEnabled: true,
      ageGroupOverride: null,
      canvasBackground: '#ffffff',

      setAudio: (enabled) => set({ audioEnabled: enabled }),
      setAnimations: (enabled) => set({ animationsEnabled: enabled }),
      setAgeGroupOverride: (group) => set({ ageGroupOverride: group }),
      setCanvasBackground: (color) => set({ canvasBackground: color }),
    }),
    { name: 'mypaintapp-settings' }
  )
)
