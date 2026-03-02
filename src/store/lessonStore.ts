import { create } from 'zustand'
import type { Lesson, LessonProgress } from '@/types'

interface LessonState {
  activeLesson: Lesson | null
  currentStepIndex: number
  progress: LessonProgress | null
  isLessonMode: boolean

  startLesson: (lesson: Lesson, existingProgress?: LessonProgress) => void
  nextStep: () => void
  prevStep: () => void
  completeStep: (stepId: string) => void
  finishLesson: () => void
  exitLesson: () => void
}

export const useLessonStore = create<LessonState>()((set, get) => ({
  activeLesson: null,
  currentStepIndex: 0,
  progress: null,
  isLessonMode: false,

  startLesson: (lesson, existingProgress) => {
    const stepIndex = existingProgress?.currentStepIndex ?? 0
    set({
      activeLesson: lesson,
      currentStepIndex: stepIndex,
      isLessonMode: true,
      progress: existingProgress ?? {
        profileId: '',
        lessonId: lesson.id,
        currentStepIndex: 0,
        completedStepIds: [],
        completed: false,
        badgeEarned: false,
        startedAt: Date.now(),
      },
    })
  },

  nextStep: () => {
    const { activeLesson, currentStepIndex } = get()
    if (!activeLesson) return
    const next = Math.min(currentStepIndex + 1, activeLesson.steps.length - 1)
    set(state => ({
      currentStepIndex: next,
      progress: state.progress ? { ...state.progress, currentStepIndex: next } : null,
    }))
  },

  prevStep: () =>
    set(state => ({
      currentStepIndex: Math.max(0, state.currentStepIndex - 1),
    })),

  completeStep: (stepId) =>
    set(state => ({
      progress: state.progress
        ? {
            ...state.progress,
            completedStepIds: state.progress.completedStepIds.includes(stepId)
              ? state.progress.completedStepIds
              : [...state.progress.completedStepIds, stepId],
          }
        : null,
    })),

  finishLesson: () =>
    set(state => ({
      progress: state.progress
        ? { ...state.progress, completed: true, badgeEarned: true, completedAt: Date.now() }
        : null,
    })),

  exitLesson: () =>
    set({ activeLesson: null, currentStepIndex: 0, isLessonMode: false, progress: null }),
}))
