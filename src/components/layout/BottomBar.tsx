import { useToolStore } from '@/store/toolStore'
import { TOOL_DEFINITIONS } from '@/constants/tools'
import { useProfileStore } from '@/store/profileStore'
import type { ToolId } from '@/types'

interface BottomBarProps {
  onColorPicker: () => void
  onBrushSettings: () => void
}

export function BottomBar({ onColorPicker, onBrushSettings }: BottomBarProps) {
  const { activeTool, setActiveTool, color } = useToolStore()
  const { activeProfile } = useProfileStore()
  const isYoung = activeProfile?.ageGroup === 'young'

  const visibleTools = TOOL_DEFINITIONS.filter(t =>
    !isYoung || t.ageGroups.includes('both') || t.ageGroups.includes('young')
  )

  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-white border-t border-gray-200 shadow-lg overflow-x-auto">
      {/* Color swatch button */}
      <button
        onClick={onColorPicker}
        className="w-12 h-12 rounded-xl border-2 border-gray-200 shadow-sm flex-shrink-0"
        style={{ backgroundColor: `rgb(${color.r},${color.g},${color.b})` }}
        title="Pick Color"
      />

      {/* Tool strip */}
      {visibleTools.map(tool => (
        <button
          key={tool.id}
          onClick={() => setActiveTool(tool.id as ToolId)}
          className={`
            w-12 h-12 rounded-xl text-2xl flex-shrink-0 flex items-center justify-center transition-all
            ${activeTool === tool.id ? 'bg-orange-500 text-white scale-110 shadow-md' : 'bg-gray-100 hover:bg-gray-200'}
          `}
          title={tool.label}
        >
          {tool.icon}
        </button>
      ))}

      {/* Brush settings */}
      <button
        onClick={onBrushSettings}
        className="w-12 h-12 rounded-xl bg-gray-100 hover:bg-gray-200 text-xl flex items-center justify-center flex-shrink-0"
        title="Brush Settings"
      >
        ⚙️
      </button>
    </div>
  )
}
