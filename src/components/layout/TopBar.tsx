import { useCanvasStore } from '@/store/canvasStore'
import { useProfileStore } from '@/store/profileStore'
import { useUIStore } from '@/store/uiStore'
import { useHistory } from '@/hooks/useHistory'
import { useExport } from '@/hooks/useExport'
import { IconButton } from '../ui/IconButton'
import { Tooltip } from '../ui/Tooltip'

interface TopBarProps {
  onGalleryOpen: () => void
}

export function TopBar({ onGalleryOpen }: TopBarProps) {
  const { canUndo, canRedo } = useCanvasStore()
  const { activeProfile } = useProfileStore()
  const { isSaving } = useUIStore()
  const { undo, redo } = useHistory()
  const { exportPng } = useExport()

  return (
    <div className="flex items-center justify-between px-4 py-2 bg-white border-b border-gray-200 shadow-sm z-40">
      <div className="flex items-center gap-1">
        <span className="text-2xl font-extrabold text-orange-500 mr-3">🎨</span>
        <Tooltip text="Undo (Ctrl+Z)">
          <IconButton label="Undo" disabled={!canUndo} onClick={undo} size="sm">↩️</IconButton>
        </Tooltip>
        <Tooltip text="Redo (Ctrl+Y)">
          <IconButton label="Redo" disabled={!canRedo} onClick={redo} size="sm">↪️</IconButton>
        </Tooltip>
      </div>

      <div className="flex items-center gap-2 text-sm text-gray-500">
        {isSaving && <span className="text-xs text-orange-500 animate-pulse">Saving…</span>}
      </div>

      <div className="flex items-center gap-1">
        <Tooltip text="Download PNG">
          <IconButton label="Export" onClick={() => exportPng()} size="sm">💾</IconButton>
        </Tooltip>
        <Tooltip text="My Gallery">
          <IconButton label="Gallery" onClick={onGalleryOpen} size="sm">🖼️</IconButton>
        </Tooltip>
        <button
          onClick={onGalleryOpen}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors text-sm font-medium"
        >
          <span className="text-lg">{activeProfile?.avatarEmoji ?? '👤'}</span>
          <span className="text-gray-700 hidden sm:block">{activeProfile?.name ?? 'Painter'}</span>
        </button>
      </div>
    </div>
  )
}
