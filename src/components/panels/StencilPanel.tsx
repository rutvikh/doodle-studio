import { useStencilStore } from '@/store/stencilStore'
import { STENCIL_LIBRARY } from '@/constants/stencils'
import type { StencilCategory } from '@/types'

const CATEGORIES: { id: StencilCategory; label: string; emoji: string }[] = [
  { id: 'animals', label: 'Animals', emoji: '🐾' },
  { id: 'nature', label: 'Nature', emoji: '🌿' },
  { id: 'geometric', label: 'Shapes', emoji: '⬡' },
  { id: 'letters', label: 'Letters', emoji: '🔤' },
]

export function StencilPanel() {
  const { activeStencil, setStencil, clearStencil, toggleClip } = useStencilStore()

  return (
    <div className="flex flex-col gap-3 p-3">
      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Stencils</div>

      {activeStencil && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-3 text-sm">
          <div className="font-semibold text-orange-800 mb-2">Active: {activeStencil.definition.name}</div>
          <div className="flex gap-2">
            <button
              onClick={toggleClip}
              className={`flex-1 py-1 rounded-lg text-xs font-medium border ${activeStencil.clipEnabled ? 'bg-orange-500 text-white border-orange-500' : 'border-gray-300 text-gray-600'}`}
            >
              {activeStencil.clipEnabled ? '✂️ Clip ON' : '✂️ Clip OFF'}
            </button>
            <button onClick={clearStencil} className="px-2 py-1 rounded-lg text-xs border border-gray-300 text-gray-600">
              Remove
            </button>
          </div>
        </div>
      )}

      {CATEGORIES.map(cat => {
        const stencils = STENCIL_LIBRARY.filter(s => s.category === cat.id)
        if (stencils.length === 0) return null
        return (
          <div key={cat.id}>
            <div className="text-xs text-gray-500 font-medium mb-2">{cat.emoji} {cat.label}</div>
            <div className="grid grid-cols-3 gap-2">
              {stencils.map(s => (
                <button
                  key={s.id}
                  onClick={() => setStencil(s)}
                  className={`aspect-square rounded-xl border-2 flex items-center justify-center text-xs font-medium transition-all ${
                    activeStencil?.definition.id === s.id ? 'border-orange-400 bg-orange-50 text-orange-700' : 'border-gray-200 hover:border-gray-300 text-gray-600'
                  }`}
                >
                  <svg viewBox={s.viewBox} className="w-8 h-8" fill="currentColor">
                    <path d={s.svgPath} />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
