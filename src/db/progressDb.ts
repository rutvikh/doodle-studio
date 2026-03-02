import { getDB } from './schema'
import type { StoredLessonProgress } from '@/types'

export async function saveProgress(progress: StoredLessonProgress): Promise<void> {
  const db = await getDB()
  await db.put('lessonProgress', progress)
}

export async function getProgress(profileId: string, lessonId: string): Promise<StoredLessonProgress | undefined> {
  const db = await getDB()
  const id = `${profileId}_${lessonId}`
  return db.get('lessonProgress', id)
}

export async function getProgressByProfile(profileId: string): Promise<StoredLessonProgress[]> {
  const db = await getDB()
  return db.getAllFromIndex('lessonProgress', 'by-profile', profileId)
}
