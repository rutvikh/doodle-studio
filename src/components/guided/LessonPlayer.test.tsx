import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { LessonPlayer } from './LessonPlayer'
import type { Lesson, LessonProgress } from '@/types'

const mockCompleteCurrentStep = vi.fn()
const mockExitLesson = vi.fn()
let mockActiveLesson: Lesson | null = null
let mockCurrentStep: Lesson['steps'][number] | null = null
let mockCurrentStepIndex = 0
let mockProgress: LessonProgress | null = null

vi.mock('@/hooks/useLesson', () => ({
  useLesson: () => ({
    activeLesson: mockActiveLesson,
    currentStep: mockCurrentStep,
    currentStepIndex: mockCurrentStepIndex,
    progress: mockProgress,
    completeCurrentStep: mockCompleteCurrentStep,
    exitLesson: mockExitLesson,
    startLesson: vi.fn(),
    checkPixelCoverage: vi.fn(),
    isLessonMode: mockActiveLesson !== null,
  }),
}))

const lesson: Lesson = {
  id: 'test-lesson',
  title: 'Test Lesson',
  description: 'Test',
  category: 'color-theory',
  ageGroup: 'both',
  difficulty: 1,
  estimatedMinutes: 5,
  thumbnailEmoji: '🎨',
  steps: [
    { id: 'step-1', type: 'instruction', instruction: 'Read this instruction carefully!', completionCriteria: { type: 'manual' } },
  ],
  badge: { id: 'test-badge', name: 'Test Badge', emoji: '🏆', description: 'Done!' },
}

describe('LessonPlayer', () => {
  it('renders nothing when no active lesson', () => {
    mockActiveLesson = null
    mockCurrentStep = null
    const { container } = render(<LessonPlayer />)
    expect(container.firstChild).toBeNull()
  })

  it('shows step instruction text', () => {
    mockActiveLesson = lesson
    mockCurrentStep = lesson.steps[0]
    mockCurrentStepIndex = 0
    mockProgress = null
    render(<LessonPlayer />)
    expect(screen.getByText('Read this instruction carefully!')).toBeDefined()
  })

  it('shows Done button for instruction steps', () => {
    mockActiveLesson = lesson
    mockCurrentStep = lesson.steps[0]
    mockCurrentStepIndex = 0
    mockProgress = null
    render(<LessonPlayer />)
    expect(screen.getByText('Got it! Let\'s go →')).toBeDefined()
  })

  it('clicking Done button calls completeCurrentStep', () => {
    mockCompleteCurrentStep.mockClear()
    mockActiveLesson = lesson
    mockCurrentStep = lesson.steps[0]
    mockCurrentStepIndex = 0
    mockProgress = null
    render(<LessonPlayer />)
    fireEvent.click(screen.getByText('Got it! Let\'s go →'))
    expect(mockCompleteCurrentStep).toHaveBeenCalled()
  })

  it('shows ProgressBadge with badge name when lesson is completed', () => {
    mockActiveLesson = lesson
    mockCurrentStep = lesson.steps[0]
    mockCurrentStepIndex = 0
    mockProgress = {
      profileId: 'p1',
      lessonId: 'test-lesson',
      currentStepIndex: 0,
      completedStepIds: ['step-1'],
      completed: true,
      badgeEarned: true,
      startedAt: Date.now(),
      completedAt: Date.now(),
    }
    render(<LessonPlayer />)
    // ProgressBadge renders badge.name and badge.emoji
    expect(screen.getByText('Test Badge')).toBeDefined()
    expect(screen.getByText('🏆')).toBeDefined()
    expect(screen.getByText('🎉 Lesson Complete! 🎉')).toBeDefined()
  })

  it('shows Back to Lessons button when completed', () => {
    mockActiveLesson = lesson
    mockCurrentStep = lesson.steps[0]
    mockProgress = {
      profileId: 'p1',
      lessonId: 'test-lesson',
      currentStepIndex: 0,
      completedStepIds: ['step-1'],
      completed: true,
      badgeEarned: true,
      startedAt: Date.now(),
      completedAt: Date.now(),
    }
    render(<LessonPlayer />)
    expect(screen.getByText('Back to Lessons')).toBeDefined()
  })
})
