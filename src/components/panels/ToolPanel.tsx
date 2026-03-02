import { useToolStore } from '@/store/toolStore'
import { useProfileStore } from '@/store/profileStore'
import { TOOL_DEFINITIONS } from '@/constants/tools'
import { IconButton } from '../ui/IconButton'
import { Tooltip } from '../ui/Tooltip'
import type { ToolId } from '@/types'

export function ToolPanel() {
  const { activeTool, setActiveTool } = useToolStore()
  const { activeProfile } = useProfileStore()
  const isYoung = activeProfile?.ageGroup === 'young'

  const visibleTools = TOOL_DEFINITIONS.filter(t =>
    !isYoung || t.ageGroups.includes('both') || t.ageGroups.includes('young')
  )

  return (
    <div className="flex flex-col gap-2 p-3">
      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Tools</div>
      <div className="grid grid-cols-3 gap-2">
        {visibleTools.map(tool => (
          <Tooltip key={tool.id} text={tool.label} position="right">
            <IconButton
              label={tool.label}
              active={activeTool === tool.id}
              onClick={() => setActiveTool(tool.id as ToolId)}
              size="lg"
            >
              <span className="text-xl">{tool.icon}</span>
            </IconButton>
          </Tooltip>
        ))}
      </div>
    </div>
  )
}
