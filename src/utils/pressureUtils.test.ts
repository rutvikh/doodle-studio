import { describe, it, expect } from 'vitest'
import { normalizePressure, pressureToOpacity } from './pressureUtils'

describe('normalizePressure', () => {
  it('returns 0.5 for raw=0 (no pen support)', () => {
    expect(normalizePressure(0)).toBe(0.5)
  })

  it('clamps below 0.05 to 0.05', () => {
    expect(normalizePressure(0.01)).toBe(0.05)
  })

  it('clamps above 1 to 1', () => {
    expect(normalizePressure(2)).toBe(1)
  })

  it('passes through values in range', () => {
    expect(normalizePressure(0.5)).toBe(0.5)
    expect(normalizePressure(0.8)).toBe(0.8)
    expect(normalizePressure(1)).toBe(1)
  })
})

describe('pressureToOpacity', () => {
  it('returns min at pressure=0', () => {
    expect(pressureToOpacity(0, 0.2, 0.8)).toBeCloseTo(0.2, 5)
  })

  it('returns max at pressure=1', () => {
    expect(pressureToOpacity(1, 0.2, 0.8)).toBeCloseTo(0.8, 5)
  })

  it('interpolates at midpoint', () => {
    expect(pressureToOpacity(0.5, 0, 1)).toBeCloseTo(0.5, 5)
  })

  it('result stays within [min, max] range', () => {
    for (let p = 0; p <= 1; p += 0.1) {
      const result = pressureToOpacity(p, 0.1, 0.9)
      expect(result).toBeGreaterThanOrEqual(0.1 - 0.001)
      expect(result).toBeLessThanOrEqual(0.9 + 0.001)
    }
  })
})
