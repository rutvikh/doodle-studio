import { useState } from 'react'
import { useProfileStore } from '@/store/profileStore'
import { useLessonStore } from '@/store/lessonStore'
import { ProfileSelect } from '@/components/profile/ProfileSelect'
import { ModeSelect } from '@/components/layout/ModeSelect'
import { AppShell } from '@/components/layout/AppShell'
import { LessonBrowser } from '@/components/guided/LessonBrowser'
import { LessonPlayer } from '@/components/guided/LessonPlayer'

type AppMode = 'freestyle' | 'guided' | null

export default function App() {
  const { activeProfile } = useProfileStore()
  const { isLessonMode, exitLesson, activeLesson } = useLessonStore()
  const [appMode, setAppMode] = useState<AppMode>(null)

  // 1. No profile selected → show profile picker
  if (!activeProfile) {
    return <ProfileSelect />
  }

  // 2. Profile selected but no mode chosen → mode picker
  if (!appMode) {
    return (
      <ModeSelect
        onFreestyle={() => setAppMode('freestyle')}
        onGuided={() => setAppMode('guided')}
        onBack={() => {
          useProfileStore.getState().setActiveProfile('')
          setAppMode(null)
        }}
      />
    )
  }

  // 3. Guided mode → lesson browser (if no lesson active)
  if (appMode === 'guided' && !activeLesson) {
    return (
      <LessonBrowser
        onBack={() => setAppMode(null)}
      />
    )
  }

  // 4. Studio (freestyle or guided with active lesson)
  return (
    <div className="w-full h-full">
      <AppShell />
      {isLessonMode && activeLesson && <LessonPlayer />}
    </div>
  )
}
