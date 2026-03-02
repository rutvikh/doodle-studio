import type { BrushDab } from '@/types'
import { drawNoiseDab } from './dab'

export class PastelSimulator {
  render(ctx: CanvasRenderingContext2D, dab: BrushDab): void {
    const opacity = 0.5 + dab.pressure * 0.25
    ctx.save()
    ctx.globalCompositeOperation = 'source-over'
    drawNoiseDab(ctx, { ...dab, opacity, hardness: 0.3, radius: dab.radius * 1.2 }, 0.3)
    ctx.restore()
  }
}
