import { SURFACE_DEFINITIONS } from '@/constants/surfaces'
import type { SurfaceType } from '@/types'

interface SurfacePanelProps {
  activeSurface: SurfaceType
  onSelect: (surface: SurfaceType) => void
}

export function SurfacePanel({ activeSurface, onSelect }: SurfacePanelProps) {
  return (
    <div className="flex flex-col gap-3 p-3">
      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Surface</div>
      <div className="flex flex-col gap-2">
        {Object.values(SURFACE_DEFINITIONS).map(s => (
          <button
            key={s.id}
            onClick={() => onSelect(s.id)}
            className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${
              activeSurface === s.id ? 'border-orange-400 bg-orange-50' : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <span className="text-2xl">{s.emoji}</span>
            <div>
              <div className="font-semibold text-sm text-gray-800">{s.label}</div>
              <div className="text-xs text-gray-500">{s.description}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
