import type { BrushDab } from '@/types'
import { drawGaussianDab } from './dab'

export class OilSimulator {
  render(ctx: CanvasRenderingContext2D, dab: BrushDab): void {
    ctx.save()
    // Smear existing paint first (lower velocity = more blending)
    const blendStrength = Math.max(0, 1 - dab.velocity * 0.1)
    if (blendStrength > 0.1) {
      const r = Math.ceil(dab.radius)
      ctx.filter = `blur(${Math.ceil(r * 0.2 * blendStrength)}px)`
      ctx.globalAlpha = blendStrength * 0.3
      ctx.drawImage(
        ctx.canvas,
        dab.x - r, dab.y - r, r * 2, r * 2,
        dab.x - r, dab.y - r, r * 2, r * 2
      )
      ctx.filter = 'none'
    }
    // Paint new color
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
    drawGaussianDab(ctx, { ...dab, hardness: 0.5 })
    ctx.restore()
  }
}
