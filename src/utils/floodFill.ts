import type { RGBAColor } from '@/types'
import { getPixel, setPixel } from './canvasUtils'

function colorsMatch(a: [number,number,number,number], b: [number,number,number,number], tolerance: number): boolean {
  return Math.abs(a[0]-b[0]) <= tolerance &&
         Math.abs(a[1]-b[1]) <= tolerance &&
         Math.abs(a[2]-b[2]) <= tolerance &&
         Math.abs(a[3]-b[3]) <= tolerance
}

export function floodFill(
  ctx: CanvasRenderingContext2D,
  startX: number,
  startY: number,
  fillColor: RGBAColor,
  tolerance = 30
): void {
  const { width, height } = ctx.canvas
  const imageData = ctx.getImageData(0, 0, width, height)
  const targetColor = getPixel(imageData, startX, startY)
  const fill: [number,number,number,number] = [fillColor.r, fillColor.g, fillColor.b, 255]

  if (colorsMatch(targetColor, fill, tolerance)) return

  const stack: [number, number][] = [[Math.floor(startX), Math.floor(startY)]]
  const visited = new Uint8Array(width * height)

  while (stack.length > 0) {
    const [x, y] = stack.pop()!
    if (x < 0 || x >= width || y < 0 || y >= height) continue
    const idx = y * width + x
    if (visited[idx]) continue
    visited[idx] = 1

    const current = getPixel(imageData, x, y)
    if (!colorsMatch(current, targetColor, tolerance)) continue

    setPixel(imageData, x, y, fill[0], fill[1], fill[2], fill[3])
    stack.push([x+1, y], [x-1, y], [x, y+1], [x, y-1])
  }

  ctx.putImageData(imageData, 0, 0)
}
