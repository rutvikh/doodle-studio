export type ToolId =
  | 'brush'
  | 'sponge'
  | 'blender'
  | 'palette-knife'
  | 'roller'
  | 'fill'
  | 'eraser'
  | 'eyedropper'
  | 'mask-pen'

export type PaintType =
  | 'crayon'
  | 'watercolor'
  | 'acrylic'
  | 'oil'
  | 'gouache'
  | 'marker'
  | 'pastel'

export type SurfaceType =
  | 'paper'
  | 'canvas'
  | 'wood'
  | 'watercolor-paper'
  | 'cardboard'

export type BrushShape = 'round' | 'flat' | 'fan' | 'square'

export interface ToolOptions {
  size: number
  opacity: number
  hardness: number
  spacing: number
  brushShape: BrushShape
  paintType: PaintType
}

export interface ToolDefinition {
  id: ToolId
  label: string
  icon: string
  ageGroups: ('young' | 'older' | 'both')[]
}
