import { useCanvasStore } from '@/store/canvasStore'
import { useHistory } from '@/hooks/useHistory'
import { LayerManager } from '@/engine/LayerManager'
import type { Layer } from '@/types'

interface LayerPanelProps {
  layerManager: LayerManager | null
}

export function LayerPanel({ layerManager }: LayerPanelProps) {
  const { layers, activeLayerId, setActiveLayer, updateLayer, addLayer, removeLayer } = useCanvasStore()
  const { snapshot } = useHistory()
  const paintLayers = layers.filter(l => l.type === 'paint').reverse()

  const handleAddLayer = () => {
    if (!layerManager) return
    const layer = layerManager.createLayer('paint')
    layerManager.addLayer(layer)
    addLayer(layer)
    setActiveLayer(layer.id)
  }

  const handleDelete = (layer: Layer) => {
    if (paintLayers.length <= 1) return
    snapshot()
    removeLayer(layer.id)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-3 border-b">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Layers</span>
        <button
          onClick={handleAddLayer}
          className="text-orange-500 hover:text-orange-600 text-xl font-bold"
          title="Add Layer"
        >+</button>
      </div>
      <div className="flex-1 overflow-y-auto">
        {paintLayers.map(layer => (
          <div
            key={layer.id}
            onClick={() => setActiveLayer(layer.id)}
            className={`flex items-center gap-2 p-2 cursor-pointer border-b border-gray-100 ${
              activeLayerId === layer.id ? 'bg-orange-50 border-l-2 border-l-orange-400' : 'hover:bg-gray-50'
            }`}
          >
            <button
              onClick={e => { e.stopPropagation(); updateLayer(layer.id, { visible: !layer.visible }) }}
              className="text-lg"
              title="Toggle visibility"
            >{layer.visible ? '👁️' : '🙈'}</button>
            <span className="flex-1 text-sm text-gray-700 truncate">{layer.name}</span>
            <button
              onClick={e => { e.stopPropagation(); handleDelete(layer) }}
              className="text-red-400 hover:text-red-600 text-sm opacity-0 group-hover:opacity-100"
              title="Delete layer"
            >🗑️</button>
          </div>
        ))}
      </div>
    </div>
  )
}
