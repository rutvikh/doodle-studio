import { create } from 'zustand'

export type LayoutMode = 'mobile' | 'tablet' | 'desktop'
export type ActivePanel = 'tools' | 'brush' | 'paint' | 'surface' | 'layers' | 'stencils' | 'color' | null

interface UIState {
  layoutMode: LayoutMode
  activePanel: ActivePanel
  showLayerPanel: boolean
  showColorPicker: boolean
  showStencilPanel: boolean
  showLessonBrowser: boolean
  showGallery: boolean
  isSaving: boolean
  saveError: string | null

  setLayoutMode: (mode: LayoutMode) => void
  setActivePanel: (panel: ActivePanel) => void
  toggleLayerPanel: () => void
  toggleColorPicker: () => void
  toggleStencilPanel: () => void
  toggleLessonBrowser: () => void
  toggleGallery: () => void
  setSaving: (saving: boolean, error?: string) => void
  closeAll: () => void
}

export const useUIStore = create<UIState>()((set) => ({
  layoutMode: 'desktop',
  activePanel: 'tools',
  showLayerPanel: false,
  showColorPicker: false,
  showStencilPanel: false,
  showLessonBrowser: false,
  showGallery: false,
  isSaving: false,
  saveError: null,

  setLayoutMode: (mode) => set({ layoutMode: mode }),
  setActivePanel: (panel) => set({ activePanel: panel }),
  toggleLayerPanel: () => set(s => ({ showLayerPanel: !s.showLayerPanel })),
  toggleColorPicker: () => set(s => ({ showColorPicker: !s.showColorPicker })),
  toggleStencilPanel: () => set(s => ({ showStencilPanel: !s.showStencilPanel })),
  toggleLessonBrowser: () => set(s => ({ showLessonBrowser: !s.showLessonBrowser })),
  toggleGallery: () => set(s => ({ showGallery: !s.showGallery })),
  setSaving: (saving, error) => set({ isSaving: saving, saveError: error ?? null }),
  closeAll: () => set({
    showLayerPanel: false, showColorPicker: false,
    showStencilPanel: false, showLessonBrowser: false, showGallery: false,
    activePanel: null,
  }),
}))
