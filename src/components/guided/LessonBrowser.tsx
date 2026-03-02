import { useLesson } from '@/hooks/useLesson'
import { LESSON_DEFINITIONS } from '@/constants/lessons'
import { useProfileStore } from '@/store/profileStore'
import { Button } from '../ui/Button'
import type { Lesson } from '@/types'

interface LessonBrowserProps {
  onBack: () => void
}

export function LessonBrowser({ onBack }: LessonBrowserProps) {
  const { startLesson } = useLesson()
  const { activeProfile } = useProfileStore()
  const ageGroup = activeProfile?.ageGroup ?? 'both'

  const visibleLessons = LESSON_DEFINITIONS.filter(
    l => l.ageGroup === 'both' || l.ageGroup === ageGroup
  )

  const difficulties = ['⭐', '⭐⭐', '⭐⭐⭐']

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={onBack} className="text-gray-400 hover:text-gray-600 text-2xl">←</button>
          <div>
            <h1 className="text-3xl font-extrabold text-gray-800">Learn & Create 📚</h1>
            <p className="text-gray-500">Pick a lesson to start learning!</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {visibleLessons.map((lesson: Lesson) => (
            <button
              key={lesson.id}
              onClick={() => startLesson(lesson)}
              className="flex flex-col items-start gap-3 p-5 bg-white rounded-3xl border-2 border-gray-200 hover:border-purple-400 hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-4xl">{lesson.thumbnailEmoji}</span>
                <span className="text-sm text-gray-400">{difficulties[lesson.difficulty - 1]}</span>
              </div>
              <div>
                <div className="font-bold text-gray-800 text-lg">{lesson.title}</div>
                <div className="text-sm text-gray-500">{lesson.description}</div>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <span>⏱ ~{lesson.estimatedMinutes} min</span>
                <span>•</span>
                <span>{lesson.steps.length} steps</span>
                <span>•</span>
                <span>{lesson.badge.emoji} {lesson.badge.name}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
