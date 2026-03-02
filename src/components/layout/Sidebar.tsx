import { useState } from 'react'
import { useUIStore, type ActivePanel } from '@/store/uiStore'
import { ToolPanel } from '../panels/ToolPanel'
import { BrushPanel } from '../panels/BrushPanel'
import { PaintTypePanel } from '../panels/PaintTypePanel'
import { ColorPicker } from '../panels/ColorPicker'
import { AgeGatedWrapper } from '../ui/AgeGatedWrapper'
import type { LayerManager } from '@/engine/LayerManager'
import type { SurfaceType } from '@/types'

const NAV_ITEMS: { id: ActivePanel; emoji: string; label: string }[] = [
  { id: 'tools', emoji: '🖌️', label: 'Tools' },
  { id: 'brush', emoji: '⚙️', label: 'Brush' },
  { id: 'paint', emoji: '🎨', label: 'Paint' },
  { id: 'color', emoji: '🌈', label: 'Color' },
  { id: 'layers', emoji: '📚', label: 'Layers' },
  { id: 'stencils', emoji: '✂️', label: 'Stencils' },
]

interface SidebarProps {
  layerManager: LayerManager | null
  surfaceType: SurfaceType
  onSurfaceChange: (s: SurfaceType) => void
}

export function Sidebar({ layerManager, surfaceType, onSurfaceChange }: SidebarProps) {
  const { activePanel, setActivePanel } = useUIStore()

  return (
    <div className="flex h-full bg-white border-r border-gray-200 shadow-sm">
      {/* Icon nav strip */}
      <div className="flex flex-col items-center gap-1 py-3 px-1 w-16 bg-gray-50 border-r border-gray-100">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            onClick={() => setActivePanel(activePanel === item.id ? null : item.id)}
            title={item.label}
            className={`
              w-12 h-12 rounded-xl flex flex-col items-center justify-center gap-0.5 text-xl transition-all
              ${activePanel === item.id ? 'bg-orange-500 text-white shadow-md' : 'hover:bg-gray-200 text-gray-600'}
            `}
          >
            <span>{item.emoji}</span>
            <span className="text-[9px] font-medium leading-none">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Panel content */}
      {activePanel && (
        <div className="w-60 overflow-y-auto">
          {activePanel === 'tools' && <ToolPanel />}
          {activePanel === 'brush' && <BrushPanel />}
          {activePanel === 'paint' && <PaintTypePanel />}
          {activePanel === 'color' && <ColorPicker />}
          {activePanel === 'layers' && (
            <AgeGatedWrapper minAge="older">
              <div className="p-3 text-sm text-gray-500">Layers panel (coming soon)</div>
            </AgeGatedWrapper>
          )}
          {activePanel === 'stencils' && (
            <div className="p-3 text-sm text-gray-500">Stencils panel</div>
          )}
        </div>
      )}
    </div>
  )
}
