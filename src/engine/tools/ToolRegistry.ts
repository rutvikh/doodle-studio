import type { ToolId } from '@/types'
import { BaseTool } from './BaseTool'
import { BrushTool } from './BrushTool'
import { SpongeTool } from './SpongeTool'
import { BlenderTool } from './BlenderTool'
import { PaletteKnifeTool } from './PaletteKnifeTool'
import { RollerTool } from './RollerTool'
import { FillBucketTool } from './FillBucketTool'
import { EraserTool } from './EraserTool'
import { EyedropperTool } from './EyedropperTool'
import { MaskPenTool } from './MaskPenTool'

const registry: Record<ToolId, BaseTool> = {
  brush: new BrushTool(),
  sponge: new SpongeTool(),
  blender: new BlenderTool(),
  'palette-knife': new PaletteKnifeTool(),
  roller: new RollerTool(),
  fill: new FillBucketTool(),
  eraser: new EraserTool(),
  eyedropper: new EyedropperTool(),
  'mask-pen': new MaskPenTool(),
}

export function getTool(id: ToolId): BaseTool {
  return registry[id]
}

export function getEyedropper(): EyedropperTool {
  return registry['eyedropper'] as EyedropperTool
}
