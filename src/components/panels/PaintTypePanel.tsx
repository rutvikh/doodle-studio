import { useToolStore } from '@/store/toolStore'
import { useProfileStore } from '@/store/profileStore'
import { PAINT_PROPERTIES } from '@/constants/paints'
import type { PaintType } from '@/types'

const PAINT_EMOJIS: Record<PaintType, string> = {
  crayon: '🖍️',
  watercolor: '💧',
  acrylic: '🎨',
  oil: '🛢️',
  gouache: '🔵',
  marker: '✏️',
  pastel: '🌸',
}

const YOUNG_PAINTS: PaintType[] = ['crayon', 'marker', 'watercolor']

export function PaintTypePanel() {
  const { paintType, setPaintType } = useToolStore()
  const { activeProfile } = useProfileStore()
  const isYoung = activeProfile?.ageGroup === 'young'
  const paintTypes = (Object.keys(PAINT_PROPERTIES) as PaintType[]).filter(p => !isYoung || YOUNG_PAINTS.includes(p))

  return (
    <div className="flex flex-col gap-3 p-3">
      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Paint Type</div>
      <div className="flex flex-col gap-2">
        {paintTypes.map(type => {
          const props = PAINT_PROPERTIES[type]
          return (
            <button
              key={type}
              onClick={() => setPaintType(type)}
              className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${
                paintType === type ? 'border-orange-400 bg-orange-50' : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <span className="text-2xl">{PAINT_EMOJIS[type]}</span>
              <div>
                <div className="font-semibold text-sm text-gray-800 capitalize">{type}</div>
                <div className="text-xs text-gray-500">{props.description}</div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
