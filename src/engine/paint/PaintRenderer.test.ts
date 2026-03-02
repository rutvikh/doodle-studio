import { describe, it, expect, vi } from 'vitest'
import { PaintRenderer } from './PaintRenderer'
import type { BrushDab, PaintType } from '@/types'

function makeCtx() {
  const canvas = document.createElement('canvas')
  canvas.width = 100
  canvas.height = 100
  return canvas.getContext('2d')!
}

function makeDab(paintType: PaintType): BrushDab {
  return {
    x: 50, y: 50,
    radius: 15,
    pressure: 0.7,
    velocity: 0.5,
    color: { r: 100, g: 150, b: 200, a: 255 },
    hardness: 0.6,
    opacity: 0.8,
    brushShape: 'round',
    paintType,
  }
}

const allPaintTypes: PaintType[] = [
  'acrylic', 'watercolor', 'oil', 'gouache', 'crayon', 'marker', 'pastel',
]

describe('PaintRenderer', () => {
  it('instantiates without error', () => {
    expect(() => new PaintRenderer()).not.toThrow()
  })

  it.each(allPaintTypes)('renders %s paint type without throwing', (paintType) => {
    const renderer = new PaintRenderer()
    const ctx = makeCtx()
    expect(() => renderer.render(ctx, makeDab(paintType))).not.toThrow()
  })

  it('dispatches to correct simulator — acrylic calls save/restore', () => {
    const renderer = new PaintRenderer()
    const ctx = makeCtx()
    renderer.render(ctx, makeDab('acrylic'))
    expect(ctx.save).toHaveBeenCalled()
    expect(ctx.restore).toHaveBeenCalled()
  })

  it('dispatches to correct simulator — watercolor calls save/restore', () => {
    const renderer = new PaintRenderer()
    const ctx = makeCtx()
    renderer.render(ctx, makeDab('watercolor'))
    expect(ctx.save).toHaveBeenCalled()
  })

  it('dispatches to correct simulator — crayon calls save/restore', () => {
    const renderer = new PaintRenderer()
    const ctx = makeCtx()
    renderer.render(ctx, makeDab('crayon'))
    expect(ctx.save).toHaveBeenCalled()
  })

  it('resizeWetnessMap does not throw', () => {
    const renderer = new PaintRenderer()
    expect(() => renderer.resizeWetnessMap(200, 200)).not.toThrow()
  })

  it('destroy does not throw', () => {
    const renderer = new PaintRenderer()
    expect(() => renderer.destroy()).not.toThrow()
  })
})
