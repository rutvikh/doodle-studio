import type { ReactNode } from 'react'
import type { AgeGroup } from '@/types'
import { useProfileStore } from '@/store/profileStore'
import { useSettingsStore } from '@/store/settingsStore'

interface AgeGatedWrapperProps {
  minAge: AgeGroup
  children: ReactNode
  fallback?: ReactNode
}

export function AgeGatedWrapper({ minAge, children, fallback = null }: AgeGatedWrapperProps) {
  const { activeProfile } = useProfileStore()
  const { ageGroupOverride } = useSettingsStore()

  const ageGroup = ageGroupOverride ?? activeProfile?.ageGroup ?? 'young'

  if (minAge === 'older' && ageGroup === 'young') {
    return <>{fallback}</>
  }

  return <>{children}</>
}
