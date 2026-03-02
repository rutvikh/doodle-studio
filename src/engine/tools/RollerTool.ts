import { BaseTool, type ToolContext } from './BaseTool'
import { drawGaussianDab } from '../paint/dab'
import { normalizePressure } from '@/utils/pressureUtils'
import type { BrushDab } from '@/types'

export class RollerTool extends BaseTool {
  private lastY = 0

  onPointerDown(x: number, y: number, pressure: number, ctx: ToolContext): void {
    if (!ctx.activeLayer) return
    this.isDrawing = true
    this.lastY = y
    ctx.onStrokeStart?.()
    this.drawRoller(x, y, normalizePressure(pressure), ctx)
  }

  onPointerMove(x: number, y: number, pressure: number, ctx: ToolContext): void {
    if (!this.isDrawing || !ctx.activeLayer) return
    this.drawRoller(x, y, normalizePressure(pressure), ctx)
    this.lastY = y
  }

  onPointerUp(_x: number, _y: number, ctx: ToolContext): void {
    this.isDrawing = false
    ctx.onStrokeEnd?.()
  }

  private drawRoller(x: number, y: number, pressure: number, ctx: ToolContext): void {
    if (!ctx.activeLayer) return
    // Roller lays down a wide flat strip — simulate with a row of large flat dabs
    const w = ctx.size * 3
    const stepSize = ctx.size * 0.5
    const steps = Math.max(1, Math.ceil(w / stepSize))
    for (let i = 0; i < steps; i++) {
      const dab: BrushDab = {
        x: x - w / 2 + i * stepSize,
        y,
        radius: ctx.size * (0.4 + pressure * 0.2),
        pressure,
        velocity: 0,
        color: ctx.color,
        hardness: 0.9,
        opacity: ctx.opacity * (0.6 + pressure * 0.4),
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
