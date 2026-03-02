import type { Layer, LayerType, CanvasSize } from '@/types'

let layerIdCounter = 0

function createLayerCanvas(width: number, height: number): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  return { canvas, ctx }
}

export class LayerManager {
  private layers: Layer[] = []
  private canvasSize: CanvasSize

  constructor(width: number, height: number) {
    this.canvasSize = { width, height }
  }

  createLayer(
    type: LayerType = 'paint',
    name?: string,
    blendMode: GlobalCompositeOperation = 'source-over',
    opacity = 1
  ): Layer {
    const { canvas, ctx } = createLayerCanvas(this.canvasSize.width, this.canvasSize.height)
    const layer: Layer = {
      id: `layer-${++layerIdCounter}-${Date.now()}`,
      name: name ?? `Layer ${this.layers.filter(l => l.type === 'paint').length + 1}`,
      type,
      opacity,
      blendMode,
      visible: true,
      locked: false,
      canvas,
      ctx,
    }
    return layer
  }

  addLayer(layer: Layer, insertAfterIndex?: number): void {
    if (insertAfterIndex !== undefined) {
      this.layers.splice(insertAfterIndex + 1, 0, layer)
    } else {
      this.layers.push(layer)
    }
  }

  removeLayer(id: string): void {
    const idx = this.layers.findIndex(l => l.id === id)
    if (idx !== -1) this.layers.splice(idx, 1)
  }

  moveLayer(id: string, direction: 'up' | 'down'): void {
    const idx = this.layers.findIndex(l => l.id === id)
    if (direction === 'up' && idx < this.layers.length - 1) {
      ;[this.layers[idx], this.layers[idx + 1]] = [this.layers[idx + 1], this.layers[idx]]
    } else if (direction === 'down' && idx > 0) {
      ;[this.layers[idx], this.layers[idx - 1]] = [this.layers[idx - 1], this.layers[idx]]
    }
  }

  getLayer(id: string): Layer | undefined {
    return this.layers.find(l => l.id === id)
  }

  getLayerByType(type: LayerType): Layer | undefined {
    return this.layers.find(l => l.type === type)
  }

  getAllLayers(): Layer[] {
    return [...this.layers]
  }

  getPaintLayers(): Layer[] {
    return this.layers.filter(l => l.type === 'paint')
  }

  resize(width: number, height: number): void {
    this.canvasSize = { width, height }
    for (const layer of this.layers) {
      const imageData = layer.ctx.getImageData(0, 0, layer.canvas.width, layer.canvas.height)
      layer.canvas.width = width
      layer.canvas.height = height
      layer.ctx.putImageData(imageData, 0, 0)
    }
  }

  clear(id: string): void {
    const layer = this.getLayer(id)
    if (layer) layer.ctx.clearRect(0, 0, layer.canvas.width, layer.canvas.height)
  }

  getCanvasSize(): CanvasSize {
    return this.canvasSize
  }
}
