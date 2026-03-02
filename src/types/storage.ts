import type { SurfaceType } from './tools'

export interface StoredLayerData {
  id: string
  name: string
  opacity: number
  blendMode: GlobalCompositeOperation
  visible: boolean
  locked: boolean
  imageDataBlob: Blob
}

export interface StoredPainting {
  id: string
  profileId: string
  title: string
  thumbnailBlob: Blob
  fullBlob: Blob
  layerData: StoredLayerData[]
  surfaceType: SurfaceType
  canvasWidth: number
  canvasHeight: number
  createdAt: number
  updatedAt: number
}

export interface StoredLessonProgress {
  id: string
  profileId: string
  lessonId: string
  currentStepIndex: number
  completedStepIds: string[]
  completed: boolean
  badgeEarned: boolean
  startedAt: number
  completedAt?: number
}

export interface DBSchema {
  paintings: StoredPainting
  lessonProgress: StoredLessonProgress
}
