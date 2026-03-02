export type StencilCategory = 'animals' | 'letters' | 'nature' | 'geometric'

export interface StencilDefinition {
  id: string
  name: string
  category: StencilCategory
  svgPath: string
  viewBox: string
}

export interface StencilTransform {
  x: number
  y: number
  scale: number
  rotation: number
}

export interface ActiveStencil {
  definition: StencilDefinition
  transform: StencilTransform
  clipEnabled: boolean
}
