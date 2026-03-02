export type LayerType = 'surface' | 'paint' | 'mask' | 'preview'

export interface Layer {
  id: string
  name: string
  type: LayerType
  opacity: number
  blendMode: GlobalCompositeOperation
  visible: boolean
  locked: boolean
  canvas: HTMLCanvasElement
  ctx: CanvasRenderingContext2D
}

export interface CanvasTransform {
  scale: number
  offsetX: number
  offsetY: number
}

export interface CanvasSize {
  width: number
  height: number
}
