import { BaseTool, type ToolContext } from './BaseTool'
import { drawGaussianDab } from '../paint/dab'
import { normalizePressure } from '@/utils/pressureUtils'
import { distance } from '@/utils/vectorUtils'
import type { BrushDab } from '@/types'

export class SpongeTool extends BaseTool {
  private lastX = 0
  private lastY = 0

  onPointerDown(x: number, y: number, pressure: number, ctx: ToolContext): void {
    if (!ctx.activeLayer) return
    this.isDrawing = true
    this.lastX = x; this.lastY = y
    ctx.onStrokeStart?.()
    this.drawSponge(x, y, normalizePressure(pressure), ctx)
  }

  onPointerMove(x: number, y: number, pressure: number, ctx: ToolContext): void {
    if (!this.isDrawing || !ctx.activeLayer) return
    const dist = distance({ x, y }, { x: this.lastX, y: this.lastY })
    if (dist < ctx.size * 0.4) return
    this.drawSponge(x, y, normalizePressure(pressure), ctx)
    this.lastX = x; this.lastY = y
  }

  onPointerUp(_x: number, _y: number, ctx: ToolContext): void {
    this.isDrawing = false
    ctx.onStrokeEnd?.()
  }

  private drawSponge(x: number, y: number, pressure: number, ctx: ToolContext): void {
    if (!ctx.activeLayer) return
    const dotCount = Math.floor(20 + pressure * 30)
    const r = ctx.size * (0.8 + pressure * 0.4)
    for (let i = 0; i < dotCount; i++) {
      const angle = Math.random() * Math.PI * 2
      const dist = Math.random() * r
      const dotR = Math.random() * r * 0.3 + 1
      const dab: BrushDab = {
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist,
        radius: dotR,
        pressure,
        velocity: 0,
        color: ctx.color,
        hardness: ctx.hardness,
        opacity: ctx.opacity * pressure * 0.6,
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
}
