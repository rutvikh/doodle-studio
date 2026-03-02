import { describe, it, expect } from 'vitest'
import { STENCIL_LIBRARY } from './stencils'

describe('STENCIL_LIBRARY', () => {
  it('has at least one stencil per category', () => {
    const animals = STENCIL_LIBRARY.filter(s => s.category === 'animals')
    const nature = STENCIL_LIBRARY.filter(s => s.category === 'nature')
    const geometric = STENCIL_LIBRARY.filter(s => s.category === 'geometric')
    expect(animals.length).toBeGreaterThanOrEqual(1)
    expect(nature.length).toBeGreaterThanOrEqual(1)
    expect(geometric.length).toBeGreaterThanOrEqual(1)
  })

  it('all stencils have an svgPath', () => {
    for (const stencil of STENCIL_LIBRARY) {
      expect(stencil.svgPath).toBeTruthy()
      expect(typeof stencil.svgPath).toBe('string')
    }
  })

  it('all stencils have unique ids', () => {
    const ids = STENCIL_LIBRARY.map(s => s.id)
    const unique = new Set(ids)
    expect(unique.size).toBe(ids.length)
  })

  it('all stencils have a name', () => {
    for (const stencil of STENCIL_LIBRARY) {
      expect(stencil.name).toBeTruthy()
    }
  })

  it('all stencils have a valid category', () => {
    const validCategories = ['animals', 'nature', 'geometric']
    for (const stencil of STENCIL_LIBRARY) {
      expect(validCategories).toContain(stencil.category)
    }
  })
})
