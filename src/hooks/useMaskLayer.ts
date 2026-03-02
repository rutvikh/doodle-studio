import { useCallback } from 'react'
import { useCanvasStore } from '@/store/canvasStore'

export function useMaskLayer() {
  const { layers } = useCanvasStore()
  const maskLayer = layers.find(l => l.type === 'mask')

  const applyMask = useCallback((targetCtx: CanvasRenderingContext2D) => {
    if (!maskLayer) return
    const { canvas: maskCanvas } = maskLayer
    const { width, height } = targetCtx.canvas

    // Use destination-in with inverted mask
    const tempCanvas = document.createElement('canvas')
    tempCanvas.width = width
    tempCanvas.height = height
    const tempCtx = tempCanvas.getContext('2d')!

    // Paint white everywhere
    tempCtx.fillStyle = 'white'
    tempCtx.fillRect(0, 0, width, height)
    // Subtract mask areas
    tempCtx.globalCompositeOperation = 'destination-out'
    tempCtx.drawImage(maskCanvas, 0, 0)

    // Apply to target: only keep pixels NOT in mask
    targetCtx.globalCompositeOperation = 'destination-in'
    targetCtx.drawImage(tempCanvas, 0, 0)
    targetCtx.globalCompositeOperation = 'source-over'
  }, [maskLayer])

  return { maskLayer, applyMask, hasMask: !!maskLayer }
}
