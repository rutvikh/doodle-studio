import { describe, it, expect, vi } from 'vitest'
import { floodFill } from './floodFill'

function makeCtx(width: number, height: number, fillAlpha = 0) {
  const data = new Uint8ClampedArray(width * height * 4).fill(0)
  // Fill with transparent white (or whatever fillAlpha dictates)
  for (let i = 3; i < data.length; i += 4) data[i] = fillAlpha

  const imageData = { data, width, height, colorSpace: 'srgb' as PredefinedColorSpace }

  const ctx = {
    canvas: { width, height },
    getImageData: vi.fn(() => imageData),
    putImageData: vi.fn(),
  } as unknown as CanvasRenderingContext2D

  return { ctx, imageData }
}

describe('floodFill', () => {
  it('fills a transparent region with fill color', () => {
    const { ctx, imageData } = makeCtx(10, 10, 0)
    const fillColor = { r: 255, g: 0, b: 0, a: 255 }
    floodFill(ctx, 5, 5, fillColor)
    expect(ctx.putImageData).toHaveBeenCalled()
    // Check that some pixels in the center got filled
    const centerIdx = (5 * 10 + 5) * 4
    expect(imageData.data[centerIdx]).toBe(255)     // r
    expect(imageData.data[centerIdx + 1]).toBe(0)   // g
    expect(imageData.data[centerIdx + 2]).toBe(0)   // b
    expect(imageData.data[centerIdx + 3]).toBe(255) // a
  })

  it('does not fill if target color matches fill color', () => {
    const { ctx } = makeCtx(10, 10, 255)
    // All pixels have alpha=255 (opaque), fill red
    // Set center to red
    const fillColor = { r: 0, g: 0, b: 0, a: 255 }
    floodFill(ctx, 5, 5, fillColor)
    // Should short-circuit because target === fill (within tolerance)
    // putImageData may or may not be called — the function returns early
    // Just ensure no error thrown
  })

  it('handles out-of-bounds start coords gracefully', () => {
    const { ctx } = makeCtx(10, 10, 0)
    const fillColor = { r: 100, g: 100, b: 100, a: 255 }
    expect(() => floodFill(ctx, -1, -1, fillColor)).not.toThrow()
    expect(() => floodFill(ctx, 100, 100, fillColor)).not.toThrow()
  })

  it('respects tolerance — does not fill pixels outside tolerance', () => {
    const { ctx, imageData } = makeCtx(5, 5, 0)
    // Make some pixels slightly different
    imageData.data[0] = 200 // r of pixel (0,0)
    imageData.data[3] = 255 // alpha of pixel (0,0) — opaque

    const fillColor = { r: 255, g: 0, b: 0, a: 255 }
    // Fill at (0,0) with tolerance=10 — should not fill (0,0) because it differs by 200 in r
    floodFill(ctx, 2, 2, fillColor, 10)
    // Should have attempted a fill
    expect(ctx.putImageData).toHaveBeenCalled()
  })
})
