import { useToolStore } from '@/store/toolStore'
import { BRUSH_DEFINITIONS } from '@/constants/brushes'
import { Slider } from '../ui/Slider'
import type { BrushShape } from '@/types'

export function BrushPanel() {
  const { size, opacity, hardness, brushShape, setSize, setOpacity, setHardness, setBrushShape } = useToolStore()

  return (
    <div className="flex flex-col gap-4 p-3">
      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Brush Settings</div>

      <Slider label="Size" showValue value={size} min={1} max={200} step={1} onChange={e => setSize(+e.target.value)} />
      <Slider label="Opacity" showValue value={Math.round(opacity * 100)} formatValue={v => `${v}%`} min={1} max={100} step={1} onChange={e => setOpacity(+e.target.value / 100)} />
      <Slider label="Hardness" showValue value={Math.round(hardness * 100)} formatValue={v => `${v}%`} min={0} max={100} step={1} onChange={e => setHardness(+e.target.value / 100)} />

      <div>
        <div className="text-xs font-semibold text-gray-500 mb-2">Shape</div>
        <div className="grid grid-cols-2 gap-2">
          {Object.values(BRUSH_DEFINITIONS).map(b => (
            <button
              key={b.shape}
              onClick={() => setBrushShape(b.shape as BrushShape)}
              className={`py-2 px-3 rounded-xl border-2 text-sm font-medium transition-all ${
                brushShape === b.shape ? 'border-orange-400 bg-orange-50 text-orange-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              {b.emoji} {b.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
