import type { BrushDab } from '@/types'
import { drawGaussianDab } from './dab'

export class MarkerSimulator {
  render(ctx: CanvasRenderingContext2D, dab: BrushDab): void {
    ctx.save()
    ctx.globalCompositeOperation = 'multiply'
    drawGaussianDab(ctx, {
      ...dab,
      opacity: 0.85,
      hardness: 1.0,
    })
    ctx.restore()
  }
}
