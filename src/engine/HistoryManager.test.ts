import { describe, it, expect, beforeEach } from 'vitest'
import { HistoryManager } from './HistoryManager'

function makeSnapshot(layerId = 'layer-1') {
  const canvas = document.createElement('canvas')
  canvas.width = 10
  canvas.height = 10
  const mgr = new HistoryManager()
  return mgr.snapshotLayer(canvas, layerId)
}

describe('HistoryManager', () => {
  let mgr: HistoryManager

  beforeEach(() => {
    mgr = new HistoryManager()
  })

  it('starts with no undo/redo', () => {
    expect(mgr.canUndo()).toBe(false)
    expect(mgr.canRedo()).toBe(false)
  })

  it('push enables undo', () => {
    mgr.push([makeSnapshot()])
    expect(mgr.canUndo()).toBe(true)
    expect(mgr.canRedo()).toBe(false)
  })

  it('undo returns snapshot and enables redo', () => {
    const snap = makeSnapshot()
    mgr.push([snap])
    const result = mgr.undo()
    expect(result).not.toBeNull()
    expect(result![0].layerId).toBe('layer-1')
    expect(mgr.canUndo()).toBe(false)
    expect(mgr.canRedo()).toBe(true)
  })

  it('redo returns snapshot after undo', () => {
    mgr.push([makeSnapshot()])
    mgr.undo()
    const result = mgr.redo()
    expect(result).not.toBeNull()
    expect(mgr.canRedo()).toBe(false)
    expect(mgr.canUndo()).toBe(true)
  })

  it('push clears redo stack', () => {
    mgr.push([makeSnapshot('a')])
    mgr.undo()
    expect(mgr.canRedo()).toBe(true)
    mgr.push([makeSnapshot('b')])
    expect(mgr.canRedo()).toBe(false)
  })

  it('undo returns null when stack empty', () => {
    expect(mgr.undo()).toBeNull()
  })

  it('redo returns null when stack empty', () => {
    expect(mgr.redo()).toBeNull()
  })

  it('caps history at 20 steps', () => {
    for (let i = 0; i < 25; i++) {
      mgr.push([makeSnapshot(`layer-${i}`)])
    }
    // Only 20 undos should be possible
    let undoCount = 0
    while (mgr.canUndo()) {
      mgr.undo()
      undoCount++
    }
    expect(undoCount).toBe(20)
  })

  it('clear removes all history', () => {
    mgr.push([makeSnapshot()])
    mgr.push([makeSnapshot()])
    mgr.clear()
    expect(mgr.canUndo()).toBe(false)
    expect(mgr.canRedo()).toBe(false)
  })

  it('snapshotLayer captures imageData', () => {
    const canvas = document.createElement('canvas')
    canvas.width = 4
    canvas.height = 4
    const snap = mgr.snapshotLayer(canvas, 'test-layer')
    expect(snap.layerId).toBe('test-layer')
    expect(snap.imageData).toBeDefined()
    expect(snap.imageData.width).toBe(4)
    expect(snap.imageData.height).toBe(4)
  })
})
