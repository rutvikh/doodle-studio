import { describe, it, expect, beforeEach } from 'vitest'
import { useCanvasStore } from './canvasStore'
import type { Layer } from '@/types'

function makeLayer(id: string, type: Layer['type'] = 'paint'): Layer {
  const canvas = document.createElement('canvas')
  canvas.width = 100
  canvas.height = 100
  return {
    id,
    name: `Layer ${id}`,
    type,
    opacity: 1,
    blendMode: 'source-over',
    visible: true,
    locked: false,
    canvas,
    ctx: canvas.getContext('2d')!,
  }
}

beforeEach(() => {
  useCanvasStore.setState({
    layers: [],
    activeLayerId: null,
    canvasSize: { width: 1200, height: 900 },
    transform: { scale: 1, offsetX: 0, offsetY: 0 },
    canUndo: false,
    canRedo: false,
  })
})

describe('canvasStore.addLayer', () => {
  it('adds a layer', () => {
    useCanvasStore.getState().addLayer(makeLayer('l1'))
    expect(useCanvasStore.getState().layers).toHaveLength(1)
  })
})

describe('canvasStore.removeLayer', () => {
  it('removes a layer by id', () => {
    const l = makeLayer('l1')
    useCanvasStore.getState().addLayer(l)
    useCanvasStore.getState().removeLayer('l1')
    expect(useCanvasStore.getState().layers).toHaveLength(0)
  })

  it('clears activeLayerId if removed layer was active', () => {
    const l = makeLayer('l1')
    useCanvasStore.getState().addLayer(l)
    useCanvasStore.getState().setActiveLayer('l1')
    useCanvasStore.getState().removeLayer('l1')
    expect(useCanvasStore.getState().activeLayerId).toBeNull()
  })
})

describe('canvasStore.updateLayer', () => {
  it('updates layer properties', () => {
    const l = makeLayer('l1')
    useCanvasStore.getState().addLayer(l)
    useCanvasStore.getState().updateLayer('l1', { name: 'Renamed', opacity: 0.5 })
    const updated = useCanvasStore.getState().layers[0]
    expect(updated.name).toBe('Renamed')
    expect(updated.opacity).toBe(0.5)
  })
})

describe('canvasStore.setActiveLayer', () => {
  it('sets active layer id', () => {
    useCanvasStore.getState().setActiveLayer('l1')
    expect(useCanvasStore.getState().activeLayerId).toBe('l1')
  })
})

describe('canvasStore.resetTransform', () => {
  it('resets transform to defaults', () => {
    useCanvasStore.getState().setTransform({ scale: 2, offsetX: 100, offsetY: 50 })
    useCanvasStore.getState().resetTransform()
    expect(useCanvasStore.getState().transform).toEqual({ scale: 1, offsetX: 0, offsetY: 0 })
  })
})

describe('canvasStore.getActiveLayer', () => {
  it('returns active layer', () => {
    const l = makeLayer('l1')
    useCanvasStore.getState().addLayer(l)
    useCanvasStore.getState().setActiveLayer('l1')
    expect(useCanvasStore.getState().getActiveLayer()?.id).toBe('l1')
  })

  it('returns null when no active layer', () => {
    expect(useCanvasStore.getState().getActiveLayer()).toBeNull()
  })
})
