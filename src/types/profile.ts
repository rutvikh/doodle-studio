import type { PaintType, SurfaceType } from './tools'

export type AgeGroup = 'young' | 'older'

export interface Profile {
  id: string
  name: string
  ageGroup: AgeGroup
  avatarEmoji: string
  createdAt: number
  lastActiveAt: number
  settings: {
    defaultPaintType: PaintType
    defaultSurface: SurfaceType
    soundEnabled: boolean
    preferredMode: 'freestyle' | 'guided'
  }
}

export interface GalleryEntry {
  id: string
  profileId: string
  title: string
  thumbnailUrl: string
  createdAt: number
  updatedAt: number
}
