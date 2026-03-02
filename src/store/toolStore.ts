import { create } from 'zustand'
import type { ToolId, PaintType, BrushShape, RGBAColor } from '@/types'

interface ToolState {
  activeTool: ToolId
  paintType: PaintType
  color: RGBAColor
  size: number
  opacity: number
  hardness: number
  brushShape: BrushShape
  recentColors: RGBAColor[]

  setActiveTool: (tool: ToolId) => void
  setPaintType: (type: PaintType) => void
  setColor: (color: RGBAColor) => void
  setSize: (size: number) => void
  setOpacity: (opacity: number) => void
  setHardness: (hardness: number) => void
  setBrushShape: (shape: BrushShape) => void
  addRecentColor: (color: RGBAColor) => void
}

export const useToolStore = create<ToolState>()((set, get) => ({
  activeTool: 'brush',
  paintType: 'acrylic',
  color: { r: 30, g: 100, b: 200, a: 255 },
  size: 20,
  opacity: 0.8,
  hardness: 0.7,
  brushShape: 'round',
  recentColors: [],

  setActiveTool: (tool) => set({ activeTool: tool }),
  setPaintType: (type) => set({ paintType: type }),

  setColor: (color) => {
    const { addRecentColor, color: prev } = get()
    if (prev.r !== color.r || prev.g !== color.g || prev.b !== color.b) {
      addRecentColor(prev)
    }
    set({ color })
  },

  setSize: (size) => set({ size: Math.max(1, Math.min(200, size)) }),
  setOpacity: (opacity) => set({ opacity: Math.max(0.01, Math.min(1, opacity)) }),
  setHardness: (hardness) => set({ hardness: Math.max(0, Math.min(1, hardness)) }),
  setBrushShape: (shape) => set({ brushShape: shape }),

  addRecentColor: (color) =>
    set(state => ({
      recentColors: [color, ...state.recentColors.filter(
        c => !(c.r === color.r && c.g === color.g && c.b === color.b)
      )].slice(0, 12),
    })),
}))
