import type { BrushDab, RGBAColor, PaintType, BrushShape } from '@/types'
import type { PaintRenderer } from '../paint/PaintRenderer'

export interface ToolContext {
  activeLayer: { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } | null
  previewCtx: CanvasRenderingContext2D | null
  displayCanvas: HTMLCanvasElement | null
  maskCanvas: HTMLCanvasElement | null
  color: RGBAColor
  size: number
  opacity: number
  hardness: number
  paintType: PaintType
  brushShape: BrushShape
  paintRenderer: PaintRenderer | null
  onStrokeStart?: () => void
  onStrokeEnd?: () => void
}

export abstract class BaseTool {
  protected isDrawing = false

  abstract onPointerDown(x: number, y: number, pressure: number, ctx: ToolContext): void
  abstract onPointerMove(x: number, y: number, pressure: number, ctx: ToolContext): void
  abstract onPointerUp(x: number, y: number, ctx: ToolContext): void

  protected clearPreview(ctx: ToolContext): void {
    if (ctx.previewCtx) {
      const { width, height } = ctx.previewCtx.canvas
      ctx.previewCtx.clearRect(0, 0, width, height)
    }
  }

  protected makeDab(x: number, y: number, pressure: number, velocity: number, ctx: ToolContext): BrushDab {
    return {
      x, y,
      radius: ctx.size * (0.5 + pressure * 0.5),
      pressure,
      velocity,
      color: ctx.color,
      hardness: ctx.hardness,
      opacity: ctx.opacity * pressure,
      brushShape: ctx.brushShape,
      paintType: ctx.paintType,
    }
  }
}
