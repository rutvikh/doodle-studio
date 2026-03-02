import type { BrushShape } from '@/types'

export interface BrushDefinition {
  shape: BrushShape
  label: string
  emoji: string
  description: string
}

export const BRUSH_DEFINITIONS: Record<BrushShape, BrushDefinition> = {
  round: { shape: 'round', label: 'Round', emoji: '⭕', description: 'Classic round brush' },
  flat: { shape: 'flat', label: 'Flat', emoji: '▬', description: 'Flat bristle brush' },
  fan: { shape: 'fan', label: 'Fan', emoji: '🌬️', description: 'Fan brush for blending' },
  square: { shape: 'square', label: 'Square', emoji: '⬜', description: 'Square chisel brush' },
}
