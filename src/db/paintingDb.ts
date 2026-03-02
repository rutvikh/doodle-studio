import { getDB } from './schema'
import type { StoredPainting } from '@/types'

export async function savePainting(painting: StoredPainting): Promise<void> {
  const db = await getDB()
  await db.put('paintings', painting)
}

export async function getPainting(id: string): Promise<StoredPainting | undefined> {
  const db = await getDB()
  return db.get('paintings', id)
}

export async function getPaintingsByProfile(profileId: string): Promise<StoredPainting[]> {
  const db = await getDB()
  return db.getAllFromIndex('paintings', 'by-profile', profileId)
}

export async function deletePainting(id: string): Promise<void> {
  const db = await getDB()
  await db.delete('paintings', id)
}

export async function getAllPaintings(): Promise<StoredPainting[]> {
  const db = await getDB()
  return db.getAll('paintings')
}
