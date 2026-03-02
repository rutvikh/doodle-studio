import type { Layer } from '@/types'
import { createOffscreenCanvas, canvasToBlob } from './canvasUtils'

export async function flattenLayersToPng(
  layers: Layer[],
  width: number,
  height: number
): Promise<Blob> {
  const { canvas, ctx } = createOffscreenCanvas(width, height)
  for (const layer of layers) {
    if (!layer.visible) continue
    ctx.save()
    ctx.globalAlpha = layer.opacity
    ctx.globalCompositeOperation = layer.blendMode
    ctx.drawImage(layer.canvas, 0, 0)
    ctx.restore()
  }
  return canvasToBlob(canvas, 'image/png')
}

export async function generateThumbnail(
  source: HTMLCanvasElement,
  width = 200,
  height = 150
): Promise<Blob> {
  const { canvas, ctx } = createOffscreenCanvas(width, height)
  ctx.drawImage(source, 0, 0, width, height)
  return canvasToBlob(canvas, 'image/jpeg', 0.8)
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
