import type { BrushDab, PaintType } from '@/types'
import { CrayonSimulator } from './CrayonSimulator'
import { WatercolorSimulator } from './WatercolorSimulator'
import { AcrylicSimulator } from './AcrylicSimulator'
import { OilSimulator } from './OilSimulator'
import { GouacheSimulator } from './GouacheSimulator'
import { MarkerSimulator } from './MarkerSimulator'
import { PastelSimulator } from './PastelSimulator'

export class PaintRenderer {
  private crayon = new CrayonSimulator()
  private watercolor = new WatercolorSimulator()
  private acrylic = new AcrylicSimulator()
  private oil = new OilSimulator()
  private gouache = new GouacheSimulator()
  private marker = new MarkerSimulator()
  private pastel = new PastelSimulator()

  render(ctx: CanvasRenderingContext2D, dab: BrushDab): void {
    switch (dab.paintType) {
      case 'crayon': this.crayon.render(ctx, dab); break
      case 'watercolor': this.watercolor.render(ctx, dab); break
      case 'acrylic': this.acrylic.render(ctx, dab); break
      case 'oil': this.oil.render(ctx, dab); break
      case 'gouache': this.gouache.render(ctx, dab); break
      case 'marker': this.marker.render(ctx, dab); break
      case 'pastel': this.pastel.render(ctx, dab); break
    }
  }

  resizeWetnessMap(width: number, height: number): void {
    this.watercolor.ensureWetnessMap(width, height)
  }

  destroy(): void {
    this.watercolor.destroy()
  }
}
