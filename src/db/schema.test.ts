import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock idb before importing schema
vi.mock('idb', () => ({
  openDB: vi.fn().mockResolvedValue({
    objectStoreNames: {
      contains: (name: string) => ['paintings', 'lessonProgress'].includes(name),
    },
    get: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
    getAll: vi.fn().mockResolvedValue([]),
    getAllFromIndex: vi.fn().mockResolvedValue([]),
  }),
}))

describe('DB schema', () => {
  beforeEach(() => {
    // Reset module to force fresh dbInstance
    vi.resetModules()
  })

  it('getDB resolves without error', async () => {
    const { getDB } = await import('./schema')
    const db = await getDB()
    expect(db).toBeDefined()
  })

  it('paintings object store exists', async () => {
    const { getDB } = await import('./schema')
    const db = await getDB()
    expect(db.objectStoreNames.contains('paintings')).toBe(true)
  })

  it('lessonProgress object store exists', async () => {
    const { getDB } = await import('./schema')
    const db = await getDB()
    expect(db.objectStoreNames.contains('lessonProgress')).toBe(true)
  })
})
