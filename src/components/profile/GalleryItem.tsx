import type { StoredPainting } from '@/types'

interface GalleryItemProps {
  painting: StoredPainting
  onClick?: () => void
  onDelete?: () => void
}

export function GalleryItem({ painting, onClick, onDelete }: GalleryItemProps) {
  const date = new Date(painting.updatedAt).toLocaleDateString()
  const thumbUrl = URL.createObjectURL(painting.thumbnailBlob)

  return (
    <div
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer border border-gray-100"
      onClick={onClick}
    >
      <img src={thumbUrl} alt={painting.title} className="w-full aspect-[4/3] object-cover" />
      <div className="p-3">
        <div className="font-semibold text-sm text-gray-800 truncate">{painting.title}</div>
        <div className="text-xs text-gray-400">{date}</div>
      </div>
      {onDelete && (
        <button
          onClick={e => { e.stopPropagation(); onDelete() }}
          className="absolute top-2 right-2 w-7 h-7 bg-red-500 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
        >×</button>
      )}
    </div>
  )
}
