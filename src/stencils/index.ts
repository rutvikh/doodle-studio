import { STENCIL_LIBRARY } from '@/constants/stencils'
import type { StencilCategory, StencilDefinition } from '@/types'

export function getStencilsByCategory(category: StencilCategory): StencilDefinition[] {
  return STENCIL_LIBRARY.filter(s => s.category === category)
}

export { STENCIL_LIBRARY }
