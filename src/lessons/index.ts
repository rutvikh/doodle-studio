import { LESSON_DEFINITIONS } from '@/constants/lessons'
import type { Lesson } from '@/types'

export function getLessonById(id: string): Lesson | undefined {
  return LESSON_DEFINITIONS.find(l => l.id === id)
}

export function getLessonsByAgeGroup(ageGroup: 'young' | 'older'): Lesson[] {
  return LESSON_DEFINITIONS.filter(
    l => l.ageGroup === 'both' || l.ageGroup === ageGroup
  )
}

export { LESSON_DEFINITIONS }
