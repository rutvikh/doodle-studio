import { useCallback } from 'react'
import { useCanvasStore } from '@/store/canvasStore'
import { flattenLayersToPng } from '@/utils/exportUtils'
import { downloadBlob } from '@/utils/exportUtils'

export function useExport() {
  const { layers, canvasSize } = useCanvasStore()

  const exportPng = useCallback(async (filename = 'my-painting.png') => {
    const blob = await flattenLayersToPng(layers, canvasSize.width, canvasSize.height)
    downloadBlob(blob, filename)
  }, [layers, canvasSize])

  return { exportPng }
}
