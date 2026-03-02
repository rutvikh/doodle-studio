import type { SurfaceType } from '@/types'

export interface SurfaceDefinition {
  id: SurfaceType
  label: string
  emoji: string
  texturePath: string | null
  friction: number
  description: string
}

export const SURFACE_DEFINITIONS: Record<SurfaceType, SurfaceDefinition> = {
  paper: { id: 'paper', label: 'Paper', emoji: '📄', texturePath: null, friction: 0.5, description: 'Smooth white paper' },
  canvas: { id: 'canvas', label: 'Canvas', emoji: '🎨', texturePath: null, friction: 0.7, description: 'Textured canvas' },
  wood: { id: 'wood', label: 'Wood', emoji: '🪵', texturePath: null, friction: 0.6, description: 'Rough wood grain' },
  'watercolor-paper': { id: 'watercolor-paper', label: 'Watercolor Paper', emoji: '💧', texturePath: null, friction: 0.8, description: 'Thick textured watercolor paper' },
  cardboard: { id: 'cardboard', label: 'Cardboard', emoji: '📦', texturePath: null, friction: 0.9, description: 'Rough brown cardboard' },
}
