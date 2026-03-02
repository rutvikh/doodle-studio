import { BaseTool, type ToolContext } from './BaseTool'
import { drawGaussianDab } from '../paint/dab'
import { normalizePressure } from '@/utils/pressureUtils'
import { distance } from '@/utils/vectorUtils'
import type { BrushDab } from '@/types'

export class BrushTool extends BaseTool {
  private lastX = 0
  private lastY = 0
  private lastPressure = 0.5

  onPointerDown(x: number, y: number, pressure: number, ctx: ToolContext): void {
    if (!ctx.activeLayer) return
    this.isDrawing = true
    this.lastX = x
    this.lastY = y
    this.lastPressure = normalizePressure(pressure)
    ctx.onStrokeStart?.()
    this.drawDab(x, y, this.lastPressure, 0, ctx)
  }

  onPointerMove(x: number, y: number, pressure: number, ctx: ToolContext): void {
    if (!this.isDrawing || !ctx.activeLayer) return
    const p = normalizePressure(pressure)
    const dist = distance({ x, y }, { x: this.lastX, y: this.lastY })
    const spacing = Math.max(1, ctx.size * 0.2)

    if (dist < spacing) return

    const steps = Math.ceil(dist / spacing)
    for (let i = 1; i <= steps; i++) {
      const t = i / steps
      const ix = this.lastX + (x - this.lastX) * t
      const iy = this.lastY + (y - this.lastY) * t
      const ip = this.lastPressure + (p - this.lastPressure) * t
      this.drawDab(ix, iy, ip, dist / steps, ctx)
    }

    this.lastX = x
    this.lastY = y
    this.lastPressure = p
  }

  onPointerUp(_x: number, _y: number, ctx: ToolContext): void {
    this.isDrawing = false
    ctx.onStrokeEnd?.()
  }

  private drawDab(x: number, y: number, pressure: number, _velocity: number, ctx: ToolContext): void {
    if (!ctx.activeLayer) return
    const dab: BrushDab = {
      x, y,
      radius: ctx.size * (0.7 + pressure * 0.3),
      pressure,
      velocity: 0,
      color: ctx.color,
      hardness: ctx.hardness,
      opacity: ctx.opacity * (0.5 + pressure * 0.5),
      brushShape: ctx.brushShape,
      paintType: ctx.paintType,
    }
    if (ctx.paintRenderer) {
      ctx.paintRenderer.render(ctx.activeLayer.ctx, dab)
    } else {
      drawGaussianDab(ctx.activeLayer.ctx, dab)
    }
  }
}
