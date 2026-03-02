import { create } from 'zustand'
import type { Layer, CanvasTransform, CanvasSize } from '@/types'

interface CanvasState {
  layers: Layer[]
  activeLayerId: string | null
  canvasSize: CanvasSize
  transform: CanvasTransform
  canUndo: boolean
  canRedo: boolean

  setLayers: (layers: Layer[]) => void
  addLayer: (layer: Layer) => void
  removeLayer: (id: string) => void
  updateLayer: (id: string, updates: Partial<Omit<Layer, 'canvas' | 'ctx'>>) => void
  setActiveLayer: (id: string | null) => void
  setCanvasSize: (size: CanvasSize) => void
  setTransform: (transform: Partial<CanvasTransform>) => void
  resetTransform: () => void
  setCanUndo: (val: boolean) => void
  setCanRedo: (val: boolean) => void
  getActiveLayer: () => Layer | null
}

const DEFAULT_TRANSFORM: CanvasTransform = { scale: 1, offsetX: 0, offsetY: 0 }

export const useCanvasStore = create<CanvasState>()((set, get) => ({
  layers: [],
  activeLayerId: null,
  canvasSize: { width: 1200, height: 900 },
  transform: DEFAULT_TRANSFORM,
  canUndo: false,
  canRedo: false,

  setLayers: (layers) => set({ layers }),

  addLayer: (layer) =>
    set(state => ({ layers: [...state.layers, layer] })),

  removeLayer: (id) =>
    set(state => ({
      layers: state.layers.filter(l => l.id !== id),
      activeLayerId: state.activeLayerId === id ? null : state.activeLayerId,
    })),

  updateLayer: (id, updates) =>
    set(state => ({
      layers: state.layers.map(l => l.id === id ? { ...l, ...updates } : l),
    })),

  setActiveLayer: (id) => set({ activeLayerId: id }),

  setCanvasSize: (size) => set({ canvasSize: size }),

  setTransform: (partial) =>
    set(state => ({ transform: { ...state.transform, ...partial } })),

  resetTransform: () => set({ transform: DEFAULT_TRANSFORM }),

  setCanUndo: (val) => set({ canUndo: val }),
  setCanRedo: (val) => set({ canRedo: val }),

  getActiveLayer: () => {
    const { layers, activeLayerId } = get()
    return layers.find(l => l.id === activeLayerId) ?? null
  },
}))
