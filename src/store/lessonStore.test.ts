import { describe, it, expect, beforeEach } from 'vitest'
import { useLessonStore } from './lessonStore'
import type { Lesson } from '@/types'

const mockLesson: Lesson = {
  id: 'test-lesson',
  title: 'Test Lesson',
  description: 'A test lesson',
  category: 'color-theory',
  ageGroup: 'both',
  difficulty: 1,
  estimatedMinutes: 5,
  thumbnailEmoji: '🎨',
  steps: [
    { id: 'step-1', type: 'instruction', instruction: 'Step 1', completionCriteria: { type: 'manual' } },
    { id: 'step-2', type: 'practice', instruction: 'Step 2', completionCriteria: { type: 'pixelCoverage', threshold: 0.05 } },
    { id: 'step-3', type: 'practice', instruction: 'Step 3', completionCriteria: { type: 'manual' } },
  ],
  badge: { id: 'test-badge', name: 'Test Badge', emoji: '🏆', description: 'Test badge earned!' },
}

beforeEach(() => {
  useLessonStore.setState({
    activeLesson: null,
    currentStepIndex: 0,
    progress: null,
    isLessonMode: false,
  })
})

describe('lessonStore.startLesson', () => {
  it('starts a lesson and sets isLessonMode', () => {
    useLessonStore.getState().startLesson(mockLesson)
    expect(useLessonStore.getState().activeLesson?.id).toBe('test-lesson')
    expect(useLessonStore.getState().isLessonMode).toBe(true)
    expect(useLessonStore.getState().currentStepIndex).toBe(0)
  })

  it('initializes progress', () => {
    useLessonStore.getState().startLesson(mockLesson)
    const progress = useLessonStore.getState().progress
    expect(progress).not.toBeNull()
    expect(progress?.lessonId).toBe('test-lesson')
    expect(progress?.completed).toBe(false)
    expect(progress?.completedStepIds).toHaveLength(0)
  })
})

describe('lessonStore.nextStep', () => {
  it('advances to next step', () => {
    useLessonStore.getState().startLesson(mockLesson)
    useLessonStore.getState().nextStep()
    expect(useLessonStore.getState().currentStepIndex).toBe(1)
  })

  it('does not advance past last step', () => {
    useLessonStore.getState().startLesson(mockLesson)
    useLessonStore.getState().nextStep()
    useLessonStore.getState().nextStep()
    useLessonStore.getState().nextStep() // beyond end
    expect(useLessonStore.getState().currentStepIndex).toBe(2) // max index
  })
})

describe('lessonStore.prevStep', () => {
  it('goes back to previous step', () => {
    useLessonStore.getState().startLesson(mockLesson)
    useLessonStore.getState().nextStep()
    useLessonStore.getState().prevStep()
    expect(useLessonStore.getState().currentStepIndex).toBe(0)
  })

  it('does not go below 0', () => {
    useLessonStore.getState().startLesson(mockLesson)
    useLessonStore.getState().prevStep()
    expect(useLessonStore.getState().currentStepIndex).toBe(0)
  })
})

describe('lessonStore.completeStep', () => {
  it('adds step to completedStepIds', () => {
    useLessonStore.getState().startLesson(mockLesson)
    useLessonStore.getState().completeStep('step-1')
    expect(useLessonStore.getState().progress?.completedStepIds).toContain('step-1')
  })

  it('does not duplicate completed steps', () => {
    useLessonStore.getState().startLesson(mockLesson)
    useLessonStore.getState().completeStep('step-1')
    useLessonStore.getState().completeStep('step-1')
    expect(useLessonStore.getState().progress?.completedStepIds).toHaveLength(1)
  })
})

describe('lessonStore.finishLesson', () => {
  it('marks lesson as completed with badge earned', () => {
    useLessonStore.getState().startLesson(mockLesson)
    useLessonStore.getState().finishLesson()
    const progress = useLessonStore.getState().progress
    expect(progress?.completed).toBe(true)
    expect(progress?.badgeEarned).toBe(true)
    expect(progress?.completedAt).toBeDefined()
  })
})

describe('lessonStore.exitLesson', () => {
  it('clears lesson state', () => {
    useLessonStore.getState().startLesson(mockLesson)
    useLessonStore.getState().exitLesson()
    expect(useLessonStore.getState().activeLesson).toBeNull()
    expect(useLessonStore.getState().isLessonMode).toBe(false)
    expect(useLessonStore.getState().progress).toBeNull()
    expect(useLessonStore.getState().currentStepIndex).toBe(0)
  })
})
