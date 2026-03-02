import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { LessonBrowser } from './LessonBrowser'
import { useProfileStore } from '@/store/profileStore'
import { LESSON_DEFINITIONS } from '@/constants/lessons'

const mockStartLesson = vi.fn()

vi.mock('@/hooks/useLesson', () => ({
  useLesson: () => ({
    startLesson: mockStartLesson,
    completeCurrentStep: vi.fn(),
    exitLesson: vi.fn(),
    activeLesson: null,
    currentStepIndex: 0,
    progress: null,
    isLessonMode: false,
    currentStep: null,
    checkPixelCoverage: vi.fn(),
  }),
}))

beforeEach(() => {
  mockStartLesson.mockClear()
  useProfileStore.setState({ profiles: [], activeProfileId: null, activeProfile: null })
})

describe('LessonBrowser', () => {
  it('renders visible lessons for default profile (both age groups)', () => {
    render(<LessonBrowser onBack={vi.fn()} />)
    // All "both" lessons should appear when no profile is set (defaults to 'both')
    const bothLessons = LESSON_DEFINITIONS.filter(l => l.ageGroup === 'both')
    for (const lesson of bothLessons) {
      expect(screen.getByText(lesson.title)).toBeDefined()
    }
  })

  it('clicking a lesson card calls startLesson', () => {
    render(<LessonBrowser onBack={vi.fn()} />)
    const firstLesson = LESSON_DEFINITIONS.find(l => l.ageGroup === 'both')!
    fireEvent.click(screen.getByText(firstLesson.title))
    expect(mockStartLesson).toHaveBeenCalledWith(firstLesson)
  })

  it('calls onBack when back button is clicked', () => {
    const onBack = vi.fn()
    render(<LessonBrowser onBack={onBack} />)
    fireEvent.click(screen.getByText('←'))
    expect(onBack).toHaveBeenCalled()
  })

  it('renders lesson card with title and step count', () => {
    render(<LessonBrowser onBack={vi.fn()} />)
    const lesson = LESSON_DEFINITIONS.find(l => l.ageGroup === 'both')!
    expect(screen.getByText(lesson.title)).toBeDefined()
    // Step count appears as "N steps" — use getAllByText since multiple lessons may share same count
    const stepCountText = `${lesson.steps.length} steps`
    const matches = screen.getAllByText(stepCountText)
    expect(matches.length).toBeGreaterThanOrEqual(1)
  })
})
