export function getPixel(imageData: ImageData, x: number, y: number): [number, number, number, number] {
  const idx = (Math.floor(y) * imageData.width + Math.floor(x)) * 4
  return [imageData.data[idx], imageData.data[idx + 1], imageData.data[idx + 2], imageData.data[idx + 3]]
}

export function setPixel(imageData: ImageData, x: number, y: number, r: number, g: number, b: number, a: number): void {
  const idx = (Math.floor(y) * imageData.width + Math.floor(x)) * 4
  imageData.data[idx] = r
  imageData.data[idx + 1] = g
  imageData.data[idx + 2] = b
  imageData.data[idx + 3] = a
}

export function createOffscreenCanvas(width: number, height: number): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!
  return { canvas, ctx }
}

export function clearCanvas(ctx: CanvasRenderingContext2D): void {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
}

export function canvasToBlob(canvas: HTMLCanvasElement, type = 'image/png', quality = 0.9): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (blob) resolve(blob)
      else reject(new Error('Failed to convert canvas to blob'))
    }, type, quality)
  })
}

export function countNonTransparentPixels(imageData: ImageData): number {
  let count = 0
  for (let i = 3; i < imageData.data.length; i += 4) {
    if (imageData.data[i] > 0) count++
  }
  return count
}
