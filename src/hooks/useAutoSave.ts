import { useEffect, useRef } from 'react'
import { useCanvasStore } from '@/store/canvasStore'
import { useProfileStore } from '@/store/profileStore'
import { useUIStore } from '@/store/uiStore'
import { savePainting } from '@/db/paintingDb'
import { flattenLayersToPng, generateThumbnail } from '@/utils/exportUtils'
import { createOffscreenCanvas } from '@/utils/canvasUtils'

const AUTOSAVE_INTERVAL = 30_000

export function useAutoSave(paintingId: string) {
  const { layers, canvasSize } = useCanvasStore()
  const { activeProfile } = useProfileStore()
  const { setSaving } = useUIStore()
  const lastSaveRef = useRef(0)

  useEffect(() => {
    const save = async () => {
      if (!activeProfile) return
      const paintLayers = layers.filter(l => l.type === 'paint' && l.visible)
      if (paintLayers.length === 0) return

      setSaving(true)
      try {
        const fullBlob = await flattenLayersToPng(layers, canvasSize.width, canvasSize.height)
        const { canvas: thumbCanvas } = createOffscreenCanvas(200, 150)
        const thumbCtx = thumbCanvas.getContext('2d')!
        for (const layer of layers) {
          if (!layer.visible) continue
          thumbCtx.save()
          thumbCtx.globalAlpha = layer.opacity
          thumbCtx.globalCompositeOperation = layer.blendMode
          thumbCtx.drawImage(layer.canvas, 0, 0, 200, 150)
          thumbCtx.restore()
        }
        const thumbnailBlob = await generateThumbnail(thumbCanvas)

        const layerData = await Promise.all(
          layers.filter(l => l.type === 'paint').map(async l => {
            const blob = await new Promise<Blob>((res, rej) =>
              l.canvas.toBlob(b => b ? res(b) : rej('failed'), 'image/png')
            )
            return {
              id: l.id, name: l.name, opacity: l.opacity,
              blendMode: l.blendMode, visible: l.visible, locked: l.locked,
              imageDataBlob: blob,
            }
          })
        )

        await savePainting({
          id: paintingId,
          profileId: activeProfile.id,
          title: 'My Painting',
          thumbnailBlob,
          fullBlob,
          layerData,
          surfaceType: 'paper',
          canvasWidth: canvasSize.width,
          canvasHeight: canvasSize.height,
          createdAt: lastSaveRef.current === 0 ? Date.now() : lastSaveRef.current,
          updatedAt: Date.now(),
        })
        lastSaveRef.current = Date.now()
      } catch (err) {
        console.error('Autosave failed:', err)
      } finally {
        setSaving(false)
      }
    }

    const interval = setInterval(save, AUTOSAVE_INTERVAL)
    return () => clearInterval(interval)
  }, [layers, canvasSize, activeProfile, paintingId, setSaving])
}
