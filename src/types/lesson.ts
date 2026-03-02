import type { AgeGroup } from './profile'
import type { ToolId } from './tools'

export type LessonCategory =
  | 'color-theory'
  | 'brush-strokes'
  | 'blending'
  | 'tracing'

export type StepType = 'instruction' | 'practice' | 'tracing' | 'quiz'

export interface CompletionCriteria {
  type: 'manual' | 'pixelCoverage' | 'colorUsed' | 'timeout'
  threshold?: number
  timeoutMs?: number
}

export interface LessonStep {
  id: string
  type: StepType
  instruction: string
  hint?: string
  requiredTool?: ToolId
  tracingImageUrl?: string
  referenceImageUrl?: string
  completionCriteria: CompletionCriteria
}

export interface BadgeDefinition {
  id: string
  name: string
  emoji: string
  description: string
}

export interface Lesson {
  id: string
  title: string
  description: string
  category: LessonCategory
  ageGroup: AgeGroup | 'both'
  difficulty: 1 | 2 | 3
  estimatedMinutes: number
  steps: LessonStep[]
  badge: BadgeDefinition
  unlocksAfter?: string[]
  thumbnailEmoji: string
}

export interface LessonProgress {
  profileId: string
  lessonId: string
  currentStepIndex: number
  completedStepIds: string[]
  completed: boolean
  badgeEarned: boolean
  startedAt: number
  completedAt?: number
}
