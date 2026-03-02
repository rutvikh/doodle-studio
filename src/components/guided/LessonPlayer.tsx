import { useLesson } from '@/hooks/useLesson'
import { StepInstruction } from './StepInstruction'
import { ProgressBadge } from './ProgressBadge'
import { Button } from '../ui/Button'

export function LessonPlayer() {
  const { activeLesson, currentStep, currentStepIndex, completeCurrentStep, exitLesson, progress } = useLesson()

  if (!activeLesson || !currentStep) return null

  const isFinished = progress?.completed

  return (
    <div className="fixed bottom-4 right-4 w-72 z-50">
      {isFinished ? (
        <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-yellow-400 text-center">
          <ProgressBadge badge={activeLesson.badge} />
          <div className="text-2xl font-bold text-yellow-500 my-4">🎉 Lesson Complete! 🎉</div>
          <Button onClick={exitLesson} className="w-full">Back to Lessons</Button>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between bg-purple-600 text-white px-4 py-2 rounded-2xl text-sm font-semibold">
            <span>📚 {activeLesson.title}</span>
            <button onClick={exitLesson} className="text-purple-200 hover:text-white text-lg">✕</button>
          </div>
          <StepInstruction
            step={currentStep}
            stepNumber={currentStepIndex + 1}
            totalSteps={activeLesson.steps.length}
            onComplete={completeCurrentStep}
          />
        </div>
      )}
    </div>
  )
}
