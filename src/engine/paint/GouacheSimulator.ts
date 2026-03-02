import type { BrushDab } from '@/types'
import { drawGaussianDab } from './dab'

export class GouacheSimulator {
  render(ctx: CanvasRenderingContext2D, dab: BrushDab): void {
    ctx.save()
    ctx.globalCompositeOperation = 'source-over'
    drawGaussianDab(ctx, {
      ...dab,
      opacity: Math.min(1, dab.opacity * 1.15),
      hardness: 0.8,
    })
    ctx.restore()
  }
}
