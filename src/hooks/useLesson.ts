import { useCallback } from 'react'
import { useLessonStore } from '@/store/lessonStore'
import { useProfileStore } from '@/store/profileStore'
import { saveProgress } from '@/db/progressDb'
import { countNonTransparentPixels } from '@/utils/canvasUtils'
import type { Lesson } from '@/types'

export function useLesson() {
  const lessonStore = useLessonStore()
  const { activeProfile } = useProfileStore()

  const startLesson = useCallback((lesson: Lesson) => {
    lessonStore.startLesson(lesson)
  }, [lessonStore])

  const completeCurrentStep = useCallback(async () => {
    const { activeLesson, currentStepIndex, progress } = lessonStore
    if (!activeLesson || !progress) return

    const step = activeLesson.steps[currentStepIndex]
    lessonStore.completeStep(step.id)

    const isLast = currentStepIndex === activeLesson.steps.length - 1
    if (isLast) {
      lessonStore.finishLesson()
      if (activeProfile) {
        const updated = lessonStore.progress!
        await saveProgress({
          id: `${activeProfile.id}_${activeLesson.id}`,
          profileId: activeProfile.id,
          lessonId: activeLesson.id,
          currentStepIndex: updated.currentStepIndex,
          completedStepIds: updated.completedStepIds,
          completed: updated.completed,
          badgeEarned: updated.badgeEarned,
          startedAt: updated.startedAt,
          completedAt: updated.completedAt,
        })
      }
    } else {
      lessonStore.nextStep()
    }
  }, [lessonStore, activeProfile])

  /**
   * Check if the active layer meets the pixelCoverage completion criterion.
   * Call this after each stroke ends when in lesson mode.
   */
  const checkPixelCoverage = useCallback((canvas: HTMLCanvasElement) => {
    const { activeLesson, currentStepIndex, progress } = lessonStore
    if (!activeLesson || !progress || progress.completed) return

    const step = activeLesson.steps[currentStepIndex]
    if (step.completionCriteria.type !== 'pixelCoverage') return

    const threshold = step.completionCriteria.threshold ?? 0.05
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const painted = countNonTransparentPixels(imageData)
    const total = canvas.width * canvas.height

    if (painted / total >= threshold) {
      completeCurrentStep()
    }
  }, [lessonStore, completeCurrentStep])

  return {
    activeLesson: lessonStore.activeLesson,
    currentStepIndex: lessonStore.currentStepIndex,
    progress: lessonStore.progress,
    isLessonMode: lessonStore.isLessonMode,
    startLesson,
    completeCurrentStep,
    checkPixelCoverage,
    exitLesson: lessonStore.exitLesson,
    nextStep: lessonStore.nextStep,
    prevStep: lessonStore.prevStep,
    currentStep: lessonStore.activeLesson?.steps[lessonStore.currentStepIndex] ?? null,
  }
}
