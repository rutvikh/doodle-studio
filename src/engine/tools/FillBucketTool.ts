import { BaseTool, type ToolContext } from './BaseTool'
import { floodFill } from '@/utils/floodFill'

export class FillBucketTool extends BaseTool {
  onPointerDown(x: number, y: number, _pressure: number, ctx: ToolContext): void {
    if (!ctx.activeLayer) return
    ctx.onStrokeStart?.()
    floodFill(ctx.activeLayer.ctx, Math.floor(x), Math.floor(y), ctx.color)
    ctx.onStrokeEnd?.()
  }

  onPointerMove(_x: number, _y: number, _pressure: number, _ctx: ToolContext): void {}
  onPointerUp(_x: number, _y: number, _ctx: ToolContext): void {}
}
