import type { LessonStep } from '@/types'
import { Button } from '../ui/Button'

interface StepInstructionProps {
  step: LessonStep
  stepNumber: number
  totalSteps: number
  onComplete: () => void
  onHint?: () => void
}

export function StepInstruction({ step, stepNumber, totalSteps, onComplete }: StepInstructionProps) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-7 h-7 rounded-full bg-purple-500 text-white text-xs font-bold flex items-center justify-center">
          {stepNumber}
        </div>
        <div className="flex-1 bg-gray-100 rounded-full h-2">
          <div
            className="bg-purple-500 h-2 rounded-full transition-all"
            style={{ width: `${(stepNumber / totalSteps) * 100}%` }}
          />
        </div>
        <span className="text-xs text-gray-400">{stepNumber}/{totalSteps}</span>
      </div>

      <p className="text-gray-800 font-medium text-sm mb-3">{step.instruction}</p>

      {step.type === 'instruction' ? (
        <Button onClick={onComplete} size="sm" className="w-full">
          Got it! Let's go →
        </Button>
      ) : (
        <Button onClick={onComplete} size="sm" className="w-full" variant="secondary">
          ✅ Done!
        </Button>
      )}

      {step.hint && (
        <details className="mt-2">
          <summary className="text-xs text-purple-500 cursor-pointer">💡 Need a hint?</summary>
          <p className="text-xs text-gray-500 mt-1 pl-2">{step.hint}</p>
        </details>
      )}
    </div>
  )
}
