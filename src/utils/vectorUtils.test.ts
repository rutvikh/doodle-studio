import { describe, it, expect } from 'vitest'
import { distance, lerp2, normalize, catmullRom, smoothPoints } from './vectorUtils'

describe('distance', () => {
  it('same point is 0', () => {
    expect(distance({ x: 5, y: 5 }, { x: 5, y: 5 })).toBe(0)
  })

  it('pythagorean 3-4-5', () => {
    expect(distance({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(5)
  })

  it('is symmetric', () => {
    const a = { x: 1, y: 2 }
    const b = { x: 4, y: 6 }
    expect(distance(a, b)).toBeCloseTo(distance(b, a), 10)
  })
})

describe('lerp2', () => {
  it('returns a at t=0', () => {
    const a = { x: 0, y: 0 }
    const b = { x: 10, y: 20 }
    expect(lerp2(a, b, 0)).toEqual(a)
  })

  it('returns b at t=1', () => {
    const a = { x: 0, y: 0 }
    const b = { x: 10, y: 20 }
    expect(lerp2(a, b, 1)).toEqual(b)
  })

  it('interpolates midpoint', () => {
    const a = { x: 0, y: 0 }
    const b = { x: 10, y: 20 }
    expect(lerp2(a, b, 0.5)).toEqual({ x: 5, y: 10 })
  })
})

describe('normalize', () => {
  it('normalizes to unit length', () => {
    const v = normalize({ x: 3, y: 4 })
    expect(v.x).toBeCloseTo(0.6, 5)
    expect(v.y).toBeCloseTo(0.8, 5)
  })

  it('returns zero vector for zero input', () => {
    expect(normalize({ x: 0, y: 0 })).toEqual({ x: 0, y: 0 })
  })

  it('already normalized vector stays the same', () => {
    const v = normalize({ x: 1, y: 0 })
    expect(v.x).toBeCloseTo(1, 5)
    expect(v.y).toBeCloseTo(0, 5)
  })
})

describe('catmullRom', () => {
  it('returns p1 at t=0', () => {
    const p0 = { x: 0, y: 0 }
    const p1 = { x: 1, y: 1 }
    const p2 = { x: 2, y: 2 }
    const p3 = { x: 3, y: 3 }
    const result = catmullRom(p0, p1, p2, p3, 0)
    expect(result.x).toBeCloseTo(1, 5)
    expect(result.y).toBeCloseTo(1, 5)
  })

  it('returns p2 at t=1', () => {
    const p0 = { x: 0, y: 0 }
    const p1 = { x: 1, y: 1 }
    const p2 = { x: 2, y: 2 }
    const p3 = { x: 3, y: 3 }
    const result = catmullRom(p0, p1, p2, p3, 1)
    expect(result.x).toBeCloseTo(2, 5)
    expect(result.y).toBeCloseTo(2, 5)
  })

  it('interpolates between p1 and p2', () => {
    const p0 = { x: 0, y: 0 }
    const p1 = { x: 0, y: 0 }
    const p2 = { x: 10, y: 0 }
    const p3 = { x: 10, y: 0 }
    const mid = catmullRom(p0, p1, p2, p3, 0.5)
    expect(mid.x).toBeCloseTo(5, 0)
  })
})

describe('smoothPoints', () => {
  it('returns original array if fewer than 4 points', () => {
    const pts = [{ x: 0, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 2 }]
    expect(smoothPoints(pts)).toEqual(pts)
  })

  it('returns more points than input for 4+ points', () => {
    const pts = [
      { x: 0, y: 0 }, { x: 1, y: 1 },
      { x: 2, y: 0 }, { x: 3, y: 1 },
    ]
    const result = smoothPoints(pts, 4)
    expect(result.length).toBeGreaterThan(pts.length)
  })
})
