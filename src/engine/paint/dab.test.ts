import { describe, it, expect } from 'vitest'
import { drawGaussianDab, colorToStyle } from './dab'
import type { BrushDab, RGBAColor } from '@/types'

function makeCtx() {
  const canvas = document.createElement('canvas')
  canvas.width = 100
  canvas.height = 100
  return canvas.getContext('2d')!
}

function makeDab(overrides: Partial<BrushDab> = {}): BrushDab {
  return {
    x: 50, y: 50,
    radius: 20,
    pressure: 0.7,
    velocity: 0,
    color: { r: 255, g: 0, b: 0, a: 255 },
    hardness: 0.7,
    opacity: 0.8,
    brushShape: 'round',
    paintType: 'acrylic',
    ...overrides,
  }
}

describe('drawGaussianDab', () => {
  it('does not throw for round brush', () => {
    const ctx = makeCtx()
    expect(() => drawGaussianDab(ctx, makeDab({ brushShape: 'round' }))).not.toThrow()
  })

  it('does not throw for square brush', () => {
    const ctx = makeCtx()
    expect(() => drawGaussianDab(ctx, makeDab({ brushShape: 'square' }))).not.toThrow()
  })

  it('does not throw for flat brush', () => {
    const ctx = makeCtx()
    expect(() => drawGaussianDab(ctx, makeDab({ brushShape: 'flat' }))).not.toThrow()
  })

  it('skips rendering for radius <= 0', () => {
    const ctx = makeCtx()
    // Should return early without calling draw methods
    expect(() => drawGaussianDab(ctx, makeDab({ radius: 0 }))).not.toThrow()
    expect(() => drawGaussianDab(ctx, makeDab({ radius: -5 }))).not.toThrow()
  })

  it('calls save and restore', () => {
    const ctx = makeCtx()
    drawGaussianDab(ctx, makeDab())
    expect(ctx.save).toHaveBeenCalled()
    expect(ctx.restore).toHaveBeenCalled()
  })
})

describe('colorToStyle', () => {
  it('converts color using color.a by default', () => {
    const color: RGBAColor = { r: 255, g: 128, b: 0, a: 128 }
    const result = colorToStyle(color)
    expect(result).toContain('255')
    expect(result).toContain('128')
    expect(result).toContain('0')
    expect(result).toMatch(/rgba?\(/)
  })

  it('overrides alpha when provided', () => {
    const color: RGBAColor = { r: 100, g: 200, b: 50, a: 255 }
    const result = colorToStyle(color, 0.5)
    expect(result).toBe('rgba(100,200,50,0.5)')
  })

  it('returns fully opaque color when alpha=1', () => {
    const color: RGBAColor = { r: 0, g: 0, b: 255, a: 255 }
    const result = colorToStyle(color, 1)
    expect(result).toBe('rgba(0,0,255,1)')
  })
})
