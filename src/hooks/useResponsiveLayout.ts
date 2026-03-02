import { useEffect } from 'react'
import { useUIStore, type LayoutMode } from '@/store/uiStore'

function getLayoutMode(width: number): LayoutMode {
  if (width < 768) return 'mobile'
  if (width < 1024) return 'tablet'
  return 'desktop'
}

export function useResponsiveLayout(): LayoutMode {
  const { layoutMode, setLayoutMode } = useUIStore()

  useEffect(() => {
    const update = () => setLayoutMode(getLayoutMode(window.innerWidth))
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [setLayoutMode])

  return layoutMode
}
