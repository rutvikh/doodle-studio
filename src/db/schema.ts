import { openDB, type IDBPDatabase } from 'idb'
import type { StoredPainting, StoredLessonProgress } from '@/types'

export interface MyPaintDB {
  paintings: {
    key: string
    value: StoredPainting
    indexes: { 'by-profile': string; 'by-updated': number }
  }
  lessonProgress: {
    key: string
    value: StoredLessonProgress
    indexes: { 'by-profile': string }
  }
}

const DB_NAME = 'myPaintAppDB'
const DB_VERSION = 1

let dbInstance: IDBPDatabase<MyPaintDB> | null = null

export async function getDB(): Promise<IDBPDatabase<MyPaintDB>> {
  if (dbInstance) return dbInstance

  dbInstance = await openDB<MyPaintDB>(DB_NAME, DB_VERSION, {
    upgrade(db, oldVersion) {
      if (oldVersion < 1) {
        const paintingStore = db.createObjectStore('paintings', { keyPath: 'id' })
        paintingStore.createIndex('by-profile', 'profileId')
        paintingStore.createIndex('by-updated', 'updatedAt')

        const progressStore = db.createObjectStore('lessonProgress', { keyPath: 'id' })
        progressStore.createIndex('by-profile', 'profileId')
      }
    },
  })

  return dbInstance
}
