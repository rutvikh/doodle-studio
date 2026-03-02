import { BaseTool, type ToolContext } from './BaseTool'
import { drawGaussianDab } from '../paint/dab'
import { normalizePressure } from '@/utils/pressureUtils'
import type { BrushDab } from '@/types'

export class PaletteKnifeTool extends BaseTool {
  private lastX = 0
  private lastY = 0

  onPointerDown(x: number, y: number, pressure: number, ctx: ToolContext): void {
    if (!ctx.activeLayer) return
    this.isDrawing = true
    this.lastX = x; this.lastY = y
    ctx.onStrokeStart?.()
    this.drawKnife(x, y, x, y, normalizePressure(pressure), ctx)
  }

  onPointerMove(x: number, y: number, pressure: number, ctx: ToolContext): void {
    if (!this.isDrawing || !ctx.activeLayer) return
    this.drawKnife(this.lastX, this.lastY, x, y, normalizePressure(pressure), ctx)
    this.lastX = x; this.lastY = y
  }

  onPointerUp(_x: number, _y: number, ctx: ToolContext): void {
    this.isDrawing = false
    ctx.onStrokeEnd?.()
  }

  private drawKnife(x0: number, y0: number, x1: number, y1: number, pressure: number, ctx: ToolContext): void {
    if (!ctx.activeLayer) return
    // Lay down a stroke of dabs along the knife path
    const dx = x1 - x0
    const dy = y1 - y0
    const len = Math.sqrt(dx * dx + dy * dy) || 1
    const steps = Math.max(1, Math.ceil(len / (ctx.size * 0.25)))
    for (let i = 0; i <= steps; i++) {
      const t = steps === 0 ? 0 : i / steps
      const dab: BrushDab = {
        x: x0 + dx * t,
        y: y0 + dy * t,
        radius: ctx.size * (0.3 + pressure * 0.2),
        pressure,
        velocity: len,
        color: ctx.color,
        hardness: 0.95,
        opacity: ctx.opacity * (0.7 + pressure * 0.3),
        brushShape: 'flat',
        paintType: ctx.paintType,
      }
      if (ctx.paintRenderer) {
        ctx.paintRenderer.render(ctx.activeLayer.ctx, dab)
      } else {
        drawGaussianDab(ctx.activeLayer.ctx, dab)
      }
    }
  }
}
