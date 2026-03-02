import type { ToolDefinition } from '@/types'

export const TOOL_DEFINITIONS: ToolDefinition[] = [
  { id: 'brush', label: 'Brush', icon: '🖌️', ageGroups: ['both'] },
  { id: 'sponge', label: 'Sponge', icon: '🧽', ageGroups: ['both'] },
  { id: 'blender', label: 'Blender', icon: '🌀', ageGroups: ['older'] },
  { id: 'palette-knife', label: 'Palette Knife', icon: '🔪', ageGroups: ['older'] },
  { id: 'roller', label: 'Roller', icon: '🎢', ageGroups: ['both'] },
  { id: 'fill', label: 'Fill', icon: '🪣', ageGroups: ['both'] },
  { id: 'eraser', label: 'Eraser', icon: '🧹', ageGroups: ['both'] },
  { id: 'eyedropper', label: 'Eyedropper', icon: '💉', ageGroups: ['older'] },
  { id: 'mask-pen', label: 'Mask Pen', icon: '🎭', ageGroups: ['older'] },
]
