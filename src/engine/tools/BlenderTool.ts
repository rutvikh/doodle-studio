import { BaseTool, type ToolContext } from './BaseTool'
import { distance } from '@/utils/vectorUtils'

export class BlenderTool extends BaseTool {
  private lastX = 0
  private lastY = 0

  onPointerDown(x: number, y: number, _pressure: number, ctx: ToolContext): void {
    if (!ctx.activeLayer) return
    this.isDrawing = true
    this.lastX = x; this.lastY = y
    ctx.onStrokeStart?.()
  }

  onPointerMove(x: number, y: number, _pressure: number, ctx: ToolContext): void {
    if (!this.isDrawing || !ctx.activeLayer) return
    const dist = distance({ x, y }, { x: this.lastX, y: this.lastY })
    if (dist < 2) return
    this.blend(x, y, ctx)
    this.lastX = x; this.lastY = y
  }

  onPointerUp(_x: number, _y: number, ctx: ToolContext): void {
    this.isDrawing = false
    ctx.onStrokeEnd?.()
  }

  private blend(x: number, y: number, ctx: ToolContext): void {
    if (!ctx.activeLayer) return
    const { canvas, ctx: c } = ctx.activeLayer
    const r = ctx.size
    const x0 = Math.max(0, Math.floor(x - r))
    const y0 = Math.max(0, Math.floor(y - r))
    const w = Math.min(canvas.width - x0, Math.ceil(r * 2))
    const h = Math.min(canvas.height - y0, Math.ceil(r * 2))
    if (w <= 0 || h <= 0) return

    c.save()
    c.filter = `blur(${Math.ceil(r * 0.3)}px)`
    const imageData = c.getImageData(x0, y0, w, h)
    c.clearRect(x0, y0, w, h)
    c.putImageData(imageData, x0, y0)
    c.restore()
  }
}
