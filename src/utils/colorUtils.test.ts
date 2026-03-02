import { describe, it, expect } from 'vitest'
import { hexToRgba, rgbaToHex, hslToRgb, rgbToHsl, lerpColor, colorDistance } from './colorUtils'

describe('hexToRgba', () => {
  it('converts hex to rgba', () => {
    expect(hexToRgba('#ff0000')).toEqual({ r: 255, g: 0, b: 0, a: 255 })
    expect(hexToRgba('#000000')).toEqual({ r: 0, g: 0, b: 0, a: 255 })
    expect(hexToRgba('#ffffff')).toEqual({ r: 255, g: 255, b: 255, a: 255 })
  })

  it('applies alpha', () => {
    const result = hexToRgba('#ff0000', 0.5)
    expect(result.a).toBe(128)
  })
})

describe('rgbaToHex', () => {
  it('converts rgba to hex', () => {
    expect(rgbaToHex({ r: 255, g: 0, b: 0, a: 255 })).toBe('#ff0000')
    expect(rgbaToHex({ r: 0, g: 255, b: 0, a: 255 })).toBe('#00ff00')
    expect(rgbaToHex({ r: 0, g: 0, b: 255, a: 255 })).toBe('#0000ff')
  })

  it('pads single-digit hex values', () => {
    expect(rgbaToHex({ r: 1, g: 2, b: 3, a: 255 })).toBe('#010203')
  })
})

describe('hslToRgb / rgbToHsl round-trip', () => {
  it('red round-trips', () => {
    const rgb = hslToRgb(0, 100, 50)
    expect(rgb.r).toBe(255)
    expect(rgb.g).toBe(0)
    expect(rgb.b).toBe(0)
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b)
    expect(hsl.h).toBe(0)
    expect(hsl.s).toBe(100)
    expect(hsl.l).toBe(50)
  })

  it('white round-trips', () => {
    const rgb = hslToRgb(0, 0, 100)
    expect(rgb.r).toBe(255)
    expect(rgb.g).toBe(255)
    expect(rgb.b).toBe(255)
    const hsl = rgbToHsl(255, 255, 255)
    expect(hsl.l).toBe(100)
    expect(hsl.s).toBe(0)
  })

  it('black round-trips', () => {
    const rgb = hslToRgb(0, 0, 0)
    expect(rgb.r).toBe(0)
    const hsl = rgbToHsl(0, 0, 0)
    expect(hsl.l).toBe(0)
  })
})

describe('lerpColor', () => {
  it('returns start color at t=0', () => {
    const a = { r: 0, g: 0, b: 0, a: 255 }
    const b = { r: 100, g: 200, b: 50, a: 255 }
    expect(lerpColor(a, b, 0)).toEqual(a)
  })

  it('returns end color at t=1', () => {
    const a = { r: 0, g: 0, b: 0, a: 255 }
    const b = { r: 100, g: 200, b: 50, a: 255 }
    expect(lerpColor(a, b, 1)).toEqual(b)
  })

  it('interpolates midpoint', () => {
    const a = { r: 0, g: 0, b: 0, a: 255 }
    const b = { r: 100, g: 200, b: 50, a: 255 }
    const mid = lerpColor(a, b, 0.5)
    expect(mid.r).toBe(50)
    expect(mid.g).toBe(100)
    expect(mid.b).toBe(25)
  })
})

describe('colorDistance', () => {
  it('same color has distance 0', () => {
    const c = { r: 100, g: 150, b: 200, a: 255 }
    expect(colorDistance(c, c)).toBe(0)
  })

  it('black to white distance is ~441', () => {
    const black = { r: 0, g: 0, b: 0, a: 255 }
    const white = { r: 255, g: 255, b: 255, a: 255 }
    expect(colorDistance(black, white)).toBeCloseTo(441.67, 1)
  })

  it('is symmetric', () => {
    const a = { r: 10, g: 20, b: 30, a: 255 }
    const b = { r: 200, g: 100, b: 50, a: 255 }
    expect(colorDistance(a, b)).toBeCloseTo(colorDistance(b, a), 10)
  })
})
