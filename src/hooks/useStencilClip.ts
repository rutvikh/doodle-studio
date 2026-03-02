import { useCallback } from 'react'
import { useStencilStore } from '@/store/stencilStore'
import { svgPathToPath2D, buildStencilMatrix } from '@/utils/svgToPath'

export function useStencilClip() {
  const { activeStencil } = useStencilStore()

  const applyClip = useCallback((ctx: CanvasRenderingContext2D) => {
    if (!activeStencil?.clipEnabled) return false

    const { transform, definition } = activeStencil
    const matrix = buildStencilMatrix(
      transform.x, transform.y,
      transform.scale, transform.rotation,
      0, 0
    )
    const path = svgPathToPath2D(definition.svgPath, matrix)
    ctx.clip(path)
    return true
  }, [activeStencil])

  return { applyClip, hasClip: activeStencil?.clipEnabled ?? false }
}
