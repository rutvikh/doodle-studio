import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { StoredPainting } from '@/types'

const mockDb = {
  put: vi.fn().mockResolvedValue('test-id'),
  get: vi.fn(),
  delete: vi.fn().mockResolvedValue(undefined),
  getAll: vi.fn().mockResolvedValue([]),
  getAllFromIndex: vi.fn().mockResolvedValue([]),
  objectStoreNames: { contains: vi.fn().mockReturnValue(true) },
}

vi.mock('./schema', () => ({
  getDB: vi.fn().mockResolvedValue(mockDb),
}))

const makePainting = (id = 'p1'): StoredPainting => ({
  id,
  profileId: 'profile-1',
  title: 'Test Painting',
  thumbnailBlob: new Blob([''], { type: 'image/png' }),
  fullBlob: new Blob([''], { type: 'image/png' }),
  layerData: [],
  surfaceType: 'paper',
  canvasWidth: 800,
  canvasHeight: 600,
  createdAt: Date.now(),
  updatedAt: Date.now(),
})

describe('paintingDb', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockDb.put.mockResolvedValue('test-id')
    mockDb.get.mockResolvedValue(undefined)
    mockDb.delete.mockResolvedValue(undefined)
    mockDb.getAll.mockResolvedValue([])
  })

  it('savePainting calls db.put', async () => {
    const { savePainting } = await import('./paintingDb')
    const painting = makePainting()
    await savePainting(painting)
    expect(mockDb.put).toHaveBeenCalledWith('paintings', painting)
  })

  it('getPainting calls db.get', async () => {
    const { getPainting } = await import('./paintingDb')
    const painting = makePainting()
    mockDb.get.mockResolvedValue(painting)
    const result = await getPainting('p1')
    expect(mockDb.get).toHaveBeenCalledWith('paintings', 'p1')
    expect(result?.id).toBe('p1')
  })

  it('getPainting returns undefined for missing id', async () => {
    const { getPainting } = await import('./paintingDb')
    mockDb.get.mockResolvedValue(undefined)
    const result = await getPainting('nonexistent')
    expect(result).toBeUndefined()
  })

  it('deletePainting calls db.delete', async () => {
    const { deletePainting } = await import('./paintingDb')
    await deletePainting('p1')
    expect(mockDb.delete).toHaveBeenCalledWith('paintings', 'p1')
  })

  it('savePainting → getPainting round-trip works', async () => {
    const painting = makePainting('round-trip-id')
    const { savePainting, getPainting } = await import('./paintingDb')

    await savePainting(painting)
    mockDb.get.mockResolvedValue(painting)
    const result = await getPainting('round-trip-id')
    expect(result?.title).toBe('Test Painting')
    expect(result?.profileId).toBe('profile-1')
  })
})
