import { useRef, useCallback } from 'react'
import { PaintRenderer } from '@/engine/paint/PaintRenderer'
import { useToolStore } from '@/store/toolStore'
import { useCanvasStore } from '@/store/canvasStore'
import type { BrushDab } from '@/types'

export function usePaintSimulation() {
  const rendererRef = useRef(new PaintRenderer())
  const { color, size, opacity, hardness, brushShape, paintType } = useToolStore()
  const { getActiveLayer, canvasSize } = useCanvasStore()

  const render = useCallback((dab: Partial<BrushDab> & { x: number; y: number; pressure: number; velocity: number }) => {
    const layer = getActiveLayer()
    if (!layer || layer.locked) return

    const fullDab: BrushDab = {
      x: dab.x,
      y: dab.y,
      radius: (dab.radius ?? size) * (0.5 + dab.pressure * 0.5),
      pressure: dab.pressure,
      velocity: dab.velocity,
      color: dab.color ?? color,
      hardness: dab.hardness ?? hardness,
      opacity: dab.opacity ?? opacity,
      brushShape: dab.brushShape ?? brushShape,
      paintType: dab.paintType ?? paintType,
    }

    rendererRef.current.render(layer.ctx, fullDab)
  }, [color, size, opacity, hardness, brushShape, paintType, getActiveLayer])

  const resize = useCallback(() => {
    rendererRef.current.resizeWetnessMap(canvasSize.width, canvasSize.height)
  }, [canvasSize])

  return { render, resize, renderer: rendererRef.current }
}
