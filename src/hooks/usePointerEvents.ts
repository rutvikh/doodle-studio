import { useRef, useCallback } from 'react'
import type { RefObject } from 'react'
import { normalizePressure } from '@/utils/pressureUtils'

export interface PointerHandlers {
  onDown: (x: number, y: number, pressure: number, pointerId: number) => void
  onMove: (x: number, y: number, pressure: number, pointerId: number) => void
  onUp: (x: number, y: number, pointerId: number) => void
}

export function usePointerEvents(
  ref: RefObject<HTMLElement | null>,
  handlers: PointerHandlers,
  transform: { scale: number; offsetX: number; offsetY: number }
): void {
  const activePointers = useRef(new Set<number>())

  const toCanvasCoords = useCallback(
    (clientX: number, clientY: number) => {
      if (!ref.current) return { x: clientX, y: clientY }
      const rect = ref.current.getBoundingClientRect()
      return {
        x: (clientX - rect.left - transform.offsetX) / transform.scale,
        y: (clientY - rect.top - transform.offsetY) / transform.scale,
      }
    },
    [ref, transform]
  )

  const onPointerDown = useCallback((e: PointerEvent) => {
    if (e.pointerType === 'touch' && activePointers.current.size >= 1) return
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    activePointers.current.add(e.pointerId)
    const { x, y } = toCanvasCoords(e.clientX, e.clientY)
    handlers.onDown(x, y, normalizePressure(e.pressure), e.pointerId)
    e.preventDefault()
  }, [handlers, toCanvasCoords])

  const onPointerMove = useCallback((e: PointerEvent) => {
    if (!activePointers.current.has(e.pointerId)) return
    const { x, y } = toCanvasCoords(e.clientX, e.clientY)
    handlers.onMove(x, y, normalizePressure(e.pressure), e.pointerId)
    e.preventDefault()
  }, [handlers, toCanvasCoords])

  const onPointerUp = useCallback((e: PointerEvent) => {
    activePointers.current.delete(e.pointerId)
    const { x, y } = toCanvasCoords(e.clientX, e.clientY)
    handlers.onUp(x, y, e.pointerId)
    e.preventDefault()
  }, [handlers, toCanvasCoords])

  // Attach/detach via useEffect in the calling component using these returned handlers
  // Or just use them directly in JSX as event handlers
  const attach = useCallback((el: HTMLElement) => {
    el.addEventListener('pointerdown', onPointerDown, { passive: false })
    el.addEventListener('pointermove', onPointerMove, { passive: false })
    el.addEventListener('pointerup', onPointerUp, { passive: false })
    el.addEventListener('pointercancel', onPointerUp, { passive: false })
  }, [onPointerDown, onPointerMove, onPointerUp])

  const detach = useCallback((el: HTMLElement) => {
    el.removeEventListener('pointerdown', onPointerDown)
    el.removeEventListener('pointermove', onPointerMove)
    el.removeEventListener('pointerup', onPointerUp)
    el.removeEventListener('pointercancel', onPointerUp)
  }, [onPointerDown, onPointerMove, onPointerUp])

  // Use a ref callback pattern for the element
  const elementRef = useRef<HTMLElement | null>(null)
  const refCallback = useCallback((el: HTMLElement | null) => {
    if (elementRef.current) detach(elementRef.current)
    elementRef.current = el
    if (el) attach(el)
  }, [attach, detach])

  // Return the ref callback for use in components
  return refCallback as unknown as void
}

export function usePointerHandlers(
  handlers: PointerHandlers,
  transform: { scale: number; offsetX: number; offsetY: number }
) {
  const activePointers = useRef(new Set<number>())

  const toCanvasCoords = useCallback(
    (e: PointerEvent, rect: DOMRect) => ({
      x: (e.clientX - rect.left - transform.offsetX) / transform.scale,
      y: (e.clientY - rect.top - transform.offsetY) / transform.scale,
    }),
    [transform]
  )

  return {
    onPointerDown: useCallback((e: React.PointerEvent) => {
      if (e.pointerType === 'touch' && activePointers.current.size >= 1) return
      e.currentTarget.setPointerCapture(e.pointerId)
      activePointers.current.add(e.pointerId)
      const rect = e.currentTarget.getBoundingClientRect()
      const { x, y } = toCanvasCoords(e.nativeEvent, rect)
      handlers.onDown(x, y, normalizePressure(e.pressure), e.pointerId)
      e.preventDefault()
    }, [handlers, toCanvasCoords]),

    onPointerMove: useCallback((e: React.PointerEvent) => {
      if (!activePointers.current.has(e.pointerId)) return
      const rect = e.currentTarget.getBoundingClientRect()
      const { x, y } = toCanvasCoords(e.nativeEvent, rect)
      handlers.onMove(x, y, normalizePressure(e.pressure), e.pointerId)
      e.preventDefault()
    }, [handlers, toCanvasCoords]),

    onPointerUp: useCallback((e: React.PointerEvent) => {
      activePointers.current.delete(e.pointerId)
      const rect = e.currentTarget.getBoundingClientRect()
      const { x, y } = toCanvasCoords(e.nativeEvent, rect)
      handlers.onUp(x, y, e.pointerId)
    }, [handlers, toCanvasCoords]),
  }
}
