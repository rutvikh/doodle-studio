import { describe, it, expect, beforeEach } from 'vitest'
import { useToolStore } from './toolStore'

beforeEach(() => {
  useToolStore.setState({
    activeTool: 'brush',
    paintType: 'acrylic',
    color: { r: 30, g: 100, b: 200, a: 255 },
    size: 20,
    opacity: 0.8,
    hardness: 0.7,
    brushShape: 'round',
    recentColors: [],
  })
})

describe('toolStore.setColor', () => {
  it('adds previous color to recentColors when color changes', () => {
    const prev = { r: 30, g: 100, b: 200, a: 255 }
    useToolStore.getState().setColor({ r: 255, g: 0, b: 0, a: 255 })
    expect(useToolStore.getState().recentColors).toContainEqual(prev)
  })

  it('does not duplicate if same color set', () => {
    const color = { r: 30, g: 100, b: 200, a: 255 }
    useToolStore.getState().setColor(color)
    expect(useToolStore.getState().recentColors).toHaveLength(0)
  })
})

describe('toolStore.addRecentColor', () => {
  it('deduplicates colors in recentColors', () => {
    const c = { r: 255, g: 0, b: 0, a: 255 }
    useToolStore.getState().addRecentColor(c)
    useToolStore.getState().addRecentColor(c)
    expect(useToolStore.getState().recentColors).toHaveLength(1)
  })

  it('caps recentColors at 12', () => {
    for (let i = 0; i < 15; i++) {
      useToolStore.getState().addRecentColor({ r: i * 10, g: 0, b: 0, a: 255 })
    }
    expect(useToolStore.getState().recentColors.length).toBeLessThanOrEqual(12)
  })
})

describe('toolStore.setSize', () => {
  it('clamps to minimum 1', () => {
    useToolStore.getState().setSize(-10)
    expect(useToolStore.getState().size).toBe(1)
  })

  it('clamps to maximum 200', () => {
    useToolStore.getState().setSize(999)
    expect(useToolStore.getState().size).toBe(200)
  })

  it('sets valid value', () => {
    useToolStore.getState().setSize(50)
    expect(useToolStore.getState().size).toBe(50)
  })
})

describe('toolStore.setOpacity', () => {
  it('clamps to minimum 0.01', () => {
    useToolStore.getState().setOpacity(-1)
    expect(useToolStore.getState().opacity).toBeGreaterThanOrEqual(0.01)
  })

  it('clamps to maximum 1', () => {
    useToolStore.getState().setOpacity(5)
    expect(useToolStore.getState().opacity).toBe(1)
  })

  it('sets valid value', () => {
    useToolStore.getState().setOpacity(0.5)
    expect(useToolStore.getState().opacity).toBeCloseTo(0.5, 5)
  })
})

describe('toolStore.setActiveTool', () => {
  it('changes the active tool', () => {
    useToolStore.getState().setActiveTool('fill')
    expect(useToolStore.getState().activeTool).toBe('fill')
  })
})

describe('toolStore.setPaintType', () => {
  it('changes the paint type', () => {
    useToolStore.getState().setPaintType('watercolor')
    expect(useToolStore.getState().paintType).toBe('watercolor')
  })
})
