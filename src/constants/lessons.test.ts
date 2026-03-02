import { describe, it, expect } from 'vitest'
import { LESSON_DEFINITIONS } from './lessons'

describe('LESSON_DEFINITIONS', () => {
  it('has exactly 7 lessons', () => {
    expect(LESSON_DEFINITIONS).toHaveLength(7)
  })

  it('each lesson has at least 1 step', () => {
    for (const lesson of LESSON_DEFINITIONS) {
      expect(lesson.steps.length).toBeGreaterThanOrEqual(1)
    }
  })

  it('each lesson has a badge defined', () => {
    for (const lesson of LESSON_DEFINITIONS) {
      expect(lesson.badge).toBeDefined()
      expect(lesson.badge.id).toBeTruthy()
      expect(lesson.badge.name).toBeTruthy()
      expect(lesson.badge.emoji).toBeTruthy()
    }
  })

  it('each lesson has a valid ageGroup', () => {
    const validAgeGroups = ['young', 'older', 'both']
    for (const lesson of LESSON_DEFINITIONS) {
      expect(validAgeGroups).toContain(lesson.ageGroup)
    }
  })

  it('each lesson has a valid category', () => {
    const validCategories = ['color-theory', 'brush-strokes', 'blending', 'tracing']
    for (const lesson of LESSON_DEFINITIONS) {
      expect(validCategories).toContain(lesson.category)
    }
  })

  it('each lesson has a difficulty of 1, 2, or 3', () => {
    for (const lesson of LESSON_DEFINITIONS) {
      expect([1, 2, 3]).toContain(lesson.difficulty)
    }
  })

  it('all lesson ids are unique', () => {
    const ids = LESSON_DEFINITIONS.map(l => l.id)
    const unique = new Set(ids)
    expect(unique.size).toBe(ids.length)
  })

  it('includes both ageGroup lessons', () => {
    const bothLessons = LESSON_DEFINITIONS.filter(l => l.ageGroup === 'both')
    expect(bothLessons.length).toBeGreaterThanOrEqual(2)
  })

  it('includes at least one tracing lesson', () => {
    const tracingLessons = LESSON_DEFINITIONS.filter(l => l.category === 'tracing')
    expect(tracingLessons.length).toBeGreaterThanOrEqual(1)
  })

  it('each step has an id and instruction', () => {
    for (const lesson of LESSON_DEFINITIONS) {
      for (const step of lesson.steps) {
        expect(step.id).toBeTruthy()
        expect(step.instruction).toBeTruthy()
        expect(step.completionCriteria).toBeDefined()
      }
    }
  })
})
