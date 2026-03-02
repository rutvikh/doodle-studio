import { useLesson } from '@/hooks/useLesson'
import { useToolStore } from '@/store/toolStore'
import { TOOL_DEFINITIONS } from '@/constants/tools'
import type { ToolId } from '@/types'

export function GuidedToolbar() {
  const { currentStep } = useLesson()
  const { activeTool, setActiveTool } = useToolStore()

  const allowedToolId = currentStep?.requiredTool
  const availableTools = allowedToolId
    ? TOOL_DEFINITIONS.filter(t => t.id === allowedToolId)
    : TOOL_DEFINITIONS.filter(t => t.ageGroups.includes('both'))

  return (
    <div className="flex items-center gap-2 p-2">
      {availableTools.map(tool => (
        <button
          key={tool.id}
          onClick={() => setActiveTool(tool.id as ToolId)}
          className={`
            w-12 h-12 rounded-xl text-2xl flex items-center justify-center transition-all
            ${activeTool === tool.id ? 'bg-purple-500 text-white scale-110' : 'bg-gray-100 hover:bg-gray-200'}
          `}
          title={tool.label}
        >
          {tool.icon}
        </button>
      ))}
    </div>
  )
}
