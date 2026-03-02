import { useEffect, useRef } from 'react'
import { CompositeRenderer } from '@/engine/CompositeRenderer'
import { useCanvasStore } from '@/store/canvasStore'

export function useLayerComposite(
  displayCanvas: HTMLCanvasElement | null,
  previewCanvas: HTMLCanvasElement | null
) {
  const rendererRef = useRef<CompositeRenderer | null>(null)
  const { layers } = useCanvasStore()

  // Keep ref updated every render so the rAF loop always reads latest layers
  // without restarting the loop on every layer change
  const layersRef = useRef(layers)
  layersRef.current = layers

  useEffect(() => {
    if (!displayCanvas) return

    const renderer = new CompositeRenderer(displayCanvas)
    rendererRef.current = renderer
    renderer.startLoop(
      () => layersRef.current,
      () => previewCanvas ?? undefined
    )

    return () => renderer.stopLoop()
  }, [displayCanvas, previewCanvas]) // NOT layers — layersRef keeps it current

  const markDirty = () => rendererRef.current?.markDirty()

  return { markDirty, renderer: rendererRef.current }
}
