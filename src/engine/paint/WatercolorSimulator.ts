import type { BrushDab, WetnessMap } from '@/types'
import { drawGaussianDab } from './dab'

export class WatercolorSimulator {
  private wetnessMap: WetnessMap | null = null
  private dryTimeout: ReturnType<typeof setTimeout> | null = null

  ensureWetnessMap(width: number, height: number): void {
    if (!this.wetnessMap || this.wetnessMap.width !== width || this.wetnessMap.height !== height) {
      this.wetnessMap = { data: new Float32Array(width * height), width, height }
    }
  }

  render(ctx: CanvasRenderingContext2D, dab: BrushDab): void {
    const { canvas } = ctx
    this.ensureWetnessMap(canvas.width, canvas.height)
    const wm = this.wetnessMap!

    // Set wetness at dab location
    const r = Math.ceil(dab.radius)
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        const cx = Math.floor(dab.x + dx)
        const cy = Math.floor(dab.y + dy)
        if (cx < 0 || cy < 0 || cx >= wm.width || cy >= wm.height) continue
        const dist = Math.sqrt(dx * dx + dy * dy) / r
        if (dist > 1) continue
        const idx = cy * wm.width + cx
        wm.data[idx] = Math.min(1, wm.data[idx] + (1 - dist) * dab.pressure)
      }
    }

    // Render the base dab
    const opacity = 0.15 + dab.pressure * 0.25
    ctx.save()
    ctx.globalCompositeOperation = 'source-over'
    drawGaussianDab(ctx, { ...dab, opacity, hardness: 0.05, radius: dab.radius * 1.5 })
    ctx.restore()

    // Bleed pass - smear nearby pixels outward
    this.bleedPass(ctx, dab)

    // Schedule drying
    this.scheduleDry()
  }

  private bleedPass(ctx: CanvasRenderingContext2D, dab: BrushDab): void {
    const r = Math.ceil(dab.radius * 1.8)
    const x0 = Math.max(0, Math.floor(dab.x - r))
    const y0 = Math.max(0, Math.floor(dab.y - r))
    const w = Math.min(ctx.canvas.width - x0, r * 2 + 1)
    const h = Math.min(ctx.canvas.height - y0, r * 2 + 1)
    if (w <= 0 || h <= 0) return

    ctx.save()
    ctx.filter = `blur(${Math.ceil(r * 0.15)}px)`
    ctx.globalAlpha = 0.15
    ctx.drawImage(ctx.canvas, x0, y0, w, h, x0, y0, w, h)
    ctx.restore()
  }

  private scheduleDry(): void {
    if (this.dryTimeout) clearTimeout(this.dryTimeout)
    this.dryTimeout = setTimeout(() => {
      if (this.wetnessMap) {
        this.wetnessMap.data.fill(0)
      }
    }, 5000)
  }

  destroy(): void {
    if (this.dryTimeout) clearTimeout(this.dryTimeout)
  }
}
