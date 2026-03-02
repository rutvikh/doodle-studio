import { BaseTool, type ToolContext } from './BaseTool'
import { normalizePressure } from '@/utils/pressureUtils'
import { distance } from '@/utils/vectorUtils'

export class EraserTool extends BaseTool {
  private lastX = 0
  private lastY = 0

  onPointerDown(x: number, y: number, pressure: number, ctx: ToolContext): void {
    if (!ctx.activeLayer) return
    this.isDrawing = true
    this.lastX = x; this.lastY = y
    ctx.onStrokeStart?.()
    this.erase(x, y, normalizePressure(pressure), ctx)
  }

  onPointerMove(x: number, y: number, pressure: number, ctx: ToolContext): void {
    if (!this.isDrawing || !ctx.activeLayer) return
    const dist = distance({ x, y }, { x: this.lastX, y: this.lastY })
    const spacing = Math.max(1, ctx.size * 0.2)
    if (dist < spacing) return

    const steps = Math.ceil(dist / spacing)
    for (let i = 1; i <= steps; i++) {
      const t = i / steps
      this.erase(
        this.lastX + (x - this.lastX) * t,
        this.lastY + (y - this.lastY) * t,
        normalizePressure(pressure),
        ctx
      )
    }
    this.lastX = x; this.lastY = y
  }

  onPointerUp(_x: number, _y: number, ctx: ToolContext): void {
    this.isDrawing = false
    ctx.onStrokeEnd?.()
  }

  private erase(x: number, y: number, pressure: number, ctx: ToolContext): void {
    if (!ctx.activeLayer) return
    const { ctx: c } = ctx.activeLayer
    const r = ctx.size * (0.5 + pressure * 0.5)
    c.save()
    c.globalCompositeOperation = 'destination-out'
    c.globalAlpha = 0.8 + pressure * 0.2
    c.beginPath()
    c.arc(x, y, r, 0, Math.PI * 2)
    c.fill()
    c.restore()
  }
}
