import { useCallback, useRef } from 'react'
import { HistoryManager } from '@/engine/HistoryManager'
import { useCanvasStore } from '@/store/canvasStore'

export function useHistory() {
  const manager = useRef(new HistoryManager())
  const { layers, setCanUndo, setCanRedo } = useCanvasStore()

  // Keep layersRef updated every render to avoid stale closure
  const layersRef = useRef(layers)
  layersRef.current = layers

  const snapshot = useCallback(() => {
    const paintLayers = layersRef.current.filter(l => l.type === 'paint')
    const snapshots = paintLayers.map(l =>
      manager.current.snapshotLayer(l.canvas, l.id)
    )
    manager.current.push(snapshots)
    setCanUndo(manager.current.canUndo())
    setCanRedo(manager.current.canRedo())
  }, [setCanUndo, setCanRedo]) // NOT layers

  const undo = useCallback(() => {
    const snapshots = manager.current.undo()
    if (!snapshots) return
    for (const snap of snapshots) {
      const layer = layersRef.current.find(l => l.id === snap.layerId)
      if (layer) {
        layer.ctx.putImageData(snap.imageData, 0, 0)
      }
    }
    setCanUndo(manager.current.canUndo())
    setCanRedo(manager.current.canRedo())
  }, [setCanUndo, setCanRedo]) // NOT layers

  const redo = useCallback(() => {
    const snapshots = manager.current.redo()
    if (!snapshots) return
    for (const snap of snapshots) {
      const layer = layersRef.current.find(l => l.id === snap.layerId)
      if (layer) {
        layer.ctx.putImageData(snap.imageData, 0, 0)
      }
    }
    setCanUndo(manager.current.canUndo())
    setCanRedo(manager.current.canRedo())
  }, [setCanUndo, setCanRedo]) // NOT layers

  return { snapshot, undo, redo, manager: manager.current }
}
