import { create } from 'zustand'
import type { ActiveStencil, StencilDefinition, StencilTransform } from '@/types'

interface StencilState {
  activeStencil: ActiveStencil | null
  setStencil: (definition: StencilDefinition) => void
  updateTransform: (transform: Partial<StencilTransform>) => void
  toggleClip: () => void
  clearStencil: () => void
}

const DEFAULT_TRANSFORM: StencilTransform = { x: 100, y: 100, scale: 1, rotation: 0 }

export const useStencilStore = create<StencilState>()((set) => ({
  activeStencil: null,

  setStencil: (definition) =>
    set({
      activeStencil: {
        definition,
        transform: { ...DEFAULT_TRANSFORM },
        clipEnabled: false,
      },
    }),

  updateTransform: (partial) =>
    set(state =>
      state.activeStencil
        ? { activeStencil: { ...state.activeStencil, transform: { ...state.activeStencil.transform, ...partial } } }
        : state
    ),

  toggleClip: () =>
    set(state =>
      state.activeStencil
        ? { activeStencil: { ...state.activeStencil, clipEnabled: !state.activeStencil.clipEnabled } }
        : state
    ),

  clearStencil: () => set({ activeStencil: null }),
}))
