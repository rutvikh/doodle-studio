import { BaseTool, type ToolContext } from './BaseTool'
import { normalizePressure } from '@/utils/pressureUtils'
import { distance } from '@/utils/vectorUtils'

export class MaskPenTool extends BaseTool {
  private lastX = 0
  private lastY = 0

  onPointerDown(x: number, y: number, pressure: number, ctx: ToolContext): void {
    this.isDrawing = true
    this.lastX = x; this.lastY = y
    ctx.onStrokeStart?.()
    this.drawMask(x, y, normalizePressure(pressure), ctx)
  }

  onPointerMove(x: number, y: number, pressure: number, ctx: ToolContext): void {
    if (!this.isDrawing) return
    const dist = distance({ x, y }, { x: this.lastX, y: this.lastY })
    if (dist < 2) return
    this.drawMask(x, y, normalizePressure(pressure), ctx)
    this.lastX = x; this.lastY = y
  }

  onPointerUp(_x: number, _y: number, ctx: ToolContext): void {
    this.isDrawing = false
    ctx.onStrokeEnd?.()
  }

  private drawMask(x: number, y: number, pressure: number, ctx: ToolContext): void {
    if (!ctx.maskCanvas) return
    const mc = ctx.maskCanvas.getContext('2d')!
    mc.save()
    mc.globalAlpha = 0.6
    mc.fillStyle = `rgba(255, 80, 80, 1)`
    mc.beginPath()
    mc.arc(x, y, ctx.size * (0.5 + pressure * 0.5), 0, Math.PI * 2)
    mc.fill()
    mc.restore()
  }
}
