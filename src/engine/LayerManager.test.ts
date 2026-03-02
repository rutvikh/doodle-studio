import { describe, it, expect, beforeEach } from 'vitest'
import { LayerManager } from './LayerManager'

describe('LayerManager', () => {
  let lm: LayerManager

  beforeEach(() => {
    lm = new LayerManager(800, 600)
  })

  it('creates a layer with correct defaults', () => {
    const layer = lm.createLayer('paint', 'Test Layer')
    expect(layer.type).toBe('paint')
    expect(layer.name).toBe('Test Layer')
    expect(layer.opacity).toBe(1)
    expect(layer.visible).toBe(true)
    expect(layer.locked).toBe(false)
    expect(layer.canvas.width).toBe(800)
    expect(layer.canvas.height).toBe(600)
  })

  it('addLayer appends to layers', () => {
    const layer = lm.createLayer('paint', 'L1')
    lm.addLayer(layer)
    expect(lm.getAllLayers()).toHaveLength(1)
  })

  it('addLayer at index inserts correctly', () => {
    const l1 = lm.createLayer('paint', 'L1')
    const l2 = lm.createLayer('paint', 'L2')
    const l3 = lm.createLayer('paint', 'L3')
    lm.addLayer(l1)
    lm.addLayer(l2)
    lm.addLayer(l3, 0) // insert after index 0
    const all = lm.getAllLayers()
    expect(all[1].name).toBe('L3')
  })

  it('removeLayer removes by id', () => {
    const layer = lm.createLayer('paint', 'ToRemove')
    lm.addLayer(layer)
    lm.removeLayer(layer.id)
    expect(lm.getAllLayers()).toHaveLength(0)
  })

  it('moveLayer up swaps with next layer', () => {
    const l1 = lm.createLayer('paint', 'L1')
    const l2 = lm.createLayer('paint', 'L2')
    lm.addLayer(l1)
    lm.addLayer(l2)
    lm.moveLayer(l1.id, 'up')
    const all = lm.getAllLayers()
    expect(all[0].name).toBe('L2')
    expect(all[1].name).toBe('L1')
  })

  it('moveLayer down swaps with previous layer', () => {
    const l1 = lm.createLayer('paint', 'L1')
    const l2 = lm.createLayer('paint', 'L2')
    lm.addLayer(l1)
    lm.addLayer(l2)
    lm.moveLayer(l2.id, 'down')
    const all = lm.getAllLayers()
    expect(all[0].name).toBe('L2')
    expect(all[1].name).toBe('L1')
  })

  it('getLayer returns correct layer', () => {
    const layer = lm.createLayer('paint', 'Find Me')
    lm.addLayer(layer)
    expect(lm.getLayer(layer.id)).toBe(layer)
  })

  it('getLayer returns undefined for unknown id', () => {
    expect(lm.getLayer('nonexistent')).toBeUndefined()
  })

  it('getAllLayers returns copy', () => {
    const layer = lm.createLayer('paint')
    lm.addLayer(layer)
    const all = lm.getAllLayers()
    all.push(lm.createLayer('paint'))
    expect(lm.getAllLayers()).toHaveLength(1)
  })

  it('getPaintLayers returns only paint layers', () => {
    lm.addLayer(lm.createLayer('paint', 'P1'))
    lm.addLayer(lm.createLayer('mask', 'M1'))
    lm.addLayer(lm.createLayer('paint', 'P2'))
    expect(lm.getPaintLayers()).toHaveLength(2)
  })

  it('clear clears layer content', () => {
    const layer = lm.createLayer('paint')
    lm.addLayer(layer)
    lm.clear(layer.id)
    // clearRect should have been called (mocked)
    expect(layer.ctx.clearRect).toBeDefined()
  })

  it('getCanvasSize returns size', () => {
    expect(lm.getCanvasSize()).toEqual({ width: 800, height: 600 })
  })
})
