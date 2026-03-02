import { useEffect, useState } from 'react'
import { useProfileStore } from '@/store/profileStore'
import { getPaintingsByProfile, deletePainting } from '@/db/paintingDb'
import type { StoredPainting } from '@/types'
import { GalleryItem } from './GalleryItem'
import { Button } from '../ui/Button'

interface GalleryProps {
  onClose: () => void
  onOpenPainting?: (painting: StoredPainting) => void
}

export function Gallery({ onClose, onOpenPainting }: GalleryProps) {
  const { activeProfile } = useProfileStore()
  const [paintings, setPaintings] = useState<StoredPainting[]>([])

  useEffect(() => {
    if (!activeProfile) return
    getPaintingsByProfile(activeProfile.id).then(setPaintings)
  }, [activeProfile])

  const handleDelete = async (id: string) => {
    await deletePainting(id)
    setPaintings(prev => prev.filter(p => p.id !== id))
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-lg font-bold text-gray-800">🖼️ My Paintings</h2>
        <Button variant="ghost" size="sm" onClick={onClose}>✕ Close</Button>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        {paintings.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <div className="text-5xl mb-3">🎨</div>
            <p>No paintings yet! Start creating.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {paintings.map(p => (
              <GalleryItem
                key={p.id}
                painting={p}
                onClick={() => onOpenPainting?.(p)}
                onDelete={() => handleDelete(p.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
