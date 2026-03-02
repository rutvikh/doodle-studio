import type { BrushDab } from '@/types'
import { drawNoiseDab } from './dab'

export class CrayonSimulator {
  render(ctx: CanvasRenderingContext2D, dab: BrushDab): void {
    const opacity = 0.6 + dab.pressure * 0.3
    ctx.save()
    ctx.globalCompositeOperation = 'multiply'
    drawNoiseDab(ctx, { ...dab, opacity, hardness: 0.6 }, 0.5)
    ctx.restore()
  }
}
