import type { BrushShape, PaintType } from './tools'

export interface RGBAColor {
  r: number
  g: number
  b: number
  a: number
}

export interface PaintProperties {
  opacityMin: number
  opacityMax: number
  hardnessDefault: number
  blendMode: GlobalCompositeOperation
  wetOnWet: boolean
  pressureSensitive: boolean
  description: string
}

export interface BrushDab {
  x: number
  y: number
  radius: number
  pressure: number
  velocity: number
  color: RGBAColor
  hardness: number
  opacity: number
  brushShape: BrushShape
  paintType: PaintType
  tiltX?: number
  tiltY?: number
}

export interface WetnessMap {
  data: Float32Array
  width: number
  height: number
}
