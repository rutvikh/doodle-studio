import type { BrushDab } from '@/types'
import { drawGaussianDab } from './dab'

export class AcrylicSimulator {
  render(ctx: CanvasRenderingContext2D, dab: BrushDab): void {
    ctx.save()
    ctx.globalCompositeOperation = 'source-over'
    drawGaussianDab(ctx, {
      ...dab,
      opacity: Math.min(1, dab.opacity * 1.1),
      hardness: 0.85,
    })
    ctx.restore()
  }
}
