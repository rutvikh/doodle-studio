import type { Layer } from '@/types'

export class CompositeRenderer {
  private displayCanvas: HTMLCanvasElement
  private displayCtx: CanvasRenderingContext2D
  private rafId: number | null = null
  private dirty = false

  constructor(displayCanvas: HTMLCanvasElement) {
    this.displayCanvas = displayCanvas
    this.displayCtx = displayCanvas.getContext('2d')!
  }

  markDirty(): void {
    this.dirty = true
  }

  composite(layers: Layer[], previewCanvas?: HTMLCanvasElement): void {
    const { width, height } = this.displayCanvas
    this.displayCtx.clearRect(0, 0, width, height)

    for (const layer of layers) {
      if (!layer.visible || layer.type === 'preview') continue
      this.displayCtx.save()
      this.displayCtx.globalAlpha = layer.opacity
      this.displayCtx.globalCompositeOperation = layer.blendMode
      this.displayCtx.drawImage(layer.canvas, 0, 0)
      this.displayCtx.restore()
    }

    if (previewCanvas) {
      this.displayCtx.save()
      this.displayCtx.globalCompositeOperation = 'source-over'
      this.displayCtx.globalAlpha = 1
      this.displayCtx.drawImage(previewCanvas, 0, 0)
      this.displayCtx.restore()
    }
  }

  startLoop(getLayers: () => Layer[], getPreview: () => HTMLCanvasElement | undefined): void {
    const loop = () => {
      if (this.dirty) {
        this.composite(getLayers(), getPreview())
        this.dirty = false
      }
      this.rafId = requestAnimationFrame(loop)
    }
    this.rafId = requestAnimationFrame(loop)
  }

  stopLoop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId)
      this.rafId = null
    }
  }

  resize(width: number, height: number): void {
    this.displayCanvas.width = width
    this.displayCanvas.height = height
  }
}
