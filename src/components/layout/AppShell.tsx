import { useRef, useCallback, useEffect, useState } from 'react'
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout'
import { useCanvasStore } from '@/store/canvasStore'
import { useToolStore } from '@/store/toolStore'
import { useHistory } from '@/hooks/useHistory'
import { useLayerComposite } from '@/hooks/useLayerComposite'
import { useLesson } from '@/hooks/useLesson'
import { LayerManager } from '@/engine/LayerManager'
import { PaintRenderer } from '@/engine/paint/PaintRenderer'
import { getTool, getEyedropper } from '@/engine/tools/ToolRegistry'
import { TopBar } from './TopBar'
import { Sidebar } from './Sidebar'
import { BottomBar } from './BottomBar'
import { CanvasStage } from '../canvas/CanvasStage'
import { CanvasStack } from '../canvas/CanvasStack'
import { SurfaceCanvas } from '../canvas/SurfaceCanvas'
import { StencilOverlay } from '../canvas/StencilOverlay'
import { GridOverlay } from '../canvas/GridOverlay'
import { TracingOverlay } from '../canvas/TracingOverlay'
import { ColorPicker } from '../panels/ColorPicker'
import { BrushPanel } from '../panels/BrushPanel'
import { Modal } from '../ui/Modal'
import { Gallery } from '../profile/Gallery'
import type { SurfaceType } from '@/types'

export function AppShell() {
  const layout = useResponsiveLayout()
  const { layers, setLayers, setActiveLayer, activeLayerId, canvasSize, transform } = useCanvasStore()
  const { activeTool, color, size, opacity, hardness, brushShape, paintType, setColor } = useToolStore()
  const { currentStep, isLessonMode, checkPixelCoverage } = useLesson()

  const displayCanvasRef = useRef<HTMLCanvasElement>(null)
  const previewCanvasRef = useRef<HTMLCanvasElement>(null)
  const canvasWrapperRef = useRef<HTMLDivElement>(null)
  const layerManagerRef = useRef<LayerManager | null>(null)
  const paintRendererRef = useRef<PaintRenderer>(new PaintRenderer())
  const isDrawingRef = useRef(false)
  const lastPosRef = useRef({ x: 0, y: 0 })
  const lastTimeRef = useRef(Date.now())

  const [surfaceType, setSurfaceType] = useState<SurfaceType>('paper')
  const [showColorModal, setShowColorModal] = useState(false)
  const [showBrushModal, setShowBrushModal] = useState(false)
  const [showGallery, setShowGallery] = useState(false)
  const [showGrid, setShowGrid] = useState(false)

  const { markDirty } = useLayerComposite(displayCanvasRef.current, previewCanvasRef.current)
  const { snapshot, undo, redo } = useHistory()

  // Use refs so closures always read the latest values without re-mounting effects
  const undoRef = useRef(undo)
  undoRef.current = undo
  const redoRef = useRef(redo)
  redoRef.current = redo
  const markDirtyRef = useRef(markDirty)
  markDirtyRef.current = markDirty
  const checkPixelCoverageRef = useRef(checkPixelCoverage)
  checkPixelCoverageRef.current = checkPixelCoverage
  const activeLayerIdRef = useRef(activeLayerId)
  activeLayerIdRef.current = activeLayerId
  const layersRef2 = useRef(layers)
  layersRef2.current = layers

  // Initialize layer manager
  useEffect(() => {
    const lm = new LayerManager(canvasSize.width, canvasSize.height)
    const layer1 = lm.createLayer('paint', 'Layer 1')
    lm.addLayer(layer1)
    layerManagerRef.current = lm
    setLayers(lm.getAllLayers())
    setActiveLayer(layer1.id)
  }, [])

  // Setup eyedropper callback
  useEffect(() => {
    const eyedropper = getEyedropper()
    eyedropper.onPickColor = (r, g, b) => setColor({ r, g, b, a: 255 })
  }, [setColor])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key === 'z') {
        e.preventDefault()
        undoRef.current()
        markDirtyRef.current?.()
      } else if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.shiftKey && e.key === 'z'))) {
        e.preventDefault()
        redoRef.current()
        markDirtyRef.current?.()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  const toCanvasCoords = useCallback((clientX: number, clientY: number) => {
    const el = canvasWrapperRef.current
    if (!el) return { x: clientX, y: clientY }
    const rect = el.getBoundingClientRect()
    return {
      x: (clientX - rect.left - transform.offsetX) / transform.scale,
      y: (clientY - rect.top - transform.offsetY) / transform.scale,
    }
  }, [transform])

  const getToolContext = useCallback(() => {
    const activeLayer = layers.find(l => l.id === activeLayerId)
    return {
      activeLayer: activeLayer ? { canvas: activeLayer.canvas, ctx: activeLayer.ctx } : null,
      previewCtx: previewCanvasRef.current?.getContext('2d') ?? null,
      displayCanvas: displayCanvasRef.current,
      maskCanvas: layers.find(l => l.type === 'mask')?.canvas ?? null,
      color,
      size,
      opacity,
      hardness,
      paintType,
      brushShape,
      paintRenderer: paintRendererRef.current,
      onStrokeStart: () => {
        snapshot()
        isDrawingRef.current = true
      },
      onStrokeEnd: () => {
        isDrawingRef.current = false
        markDirty?.()
        // B3: auto-check pixel coverage after each stroke when in lesson mode
        const al = layersRef2.current.find(l => l.id === activeLayerIdRef.current)
        if (al) {
          checkPixelCoverageRef.current(al.canvas)
        }
      },
    }
  }, [layers, activeLayerId, color, size, opacity, hardness, paintType, brushShape, snapshot, markDirty])

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    if (e.isPrimary === false) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const { x, y } = toCanvasCoords(e.clientX, e.clientY)
    lastPosRef.current = { x, y }
    lastTimeRef.current = Date.now()
    const tool = getTool(activeTool)
    const pressure = e.pressure || 0.5
    tool.onPointerDown(x, y, pressure, getToolContext())
    markDirty?.()
  }, [activeTool, toCanvasCoords, getToolContext, markDirty])

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDrawingRef.current && e.buttons === 0) return
    const { x, y } = toCanvasCoords(e.clientX, e.clientY)
    const dt = Date.now() - lastTimeRef.current
    const dist = Math.sqrt((x - lastPosRef.current.x) ** 2 + (y - lastPosRef.current.y) ** 2)
    const _velocity = dt > 0 ? dist / dt : 0
    lastPosRef.current = { x, y }
    lastTimeRef.current = Date.now()
    const tool = getTool(activeTool)
    tool.onPointerMove(x, y, e.pressure || 0.5, getToolContext())
    markDirty?.()
  }, [activeTool, toCanvasCoords, getToolContext, markDirty])

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    const { x, y } = toCanvasCoords(e.clientX, e.clientY)
    const tool = getTool(activeTool)
    tool.onPointerUp(x, y, getToolContext())
    isDrawingRef.current = false
    markDirty?.()
  }, [activeTool, toCanvasCoords, getToolContext, markDirty])

  // B1: show tracing overlay when current lesson step is a tracing step with an image
  const showTracingOverlay =
    isLessonMode &&
    currentStep?.type === 'tracing' &&
    !!currentStep.tracingImageUrl

  return (
    <div className="flex flex-col h-full w-full">
      <TopBar onGalleryOpen={() => setShowGallery(true)} />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar (desktop/tablet) */}
        {layout !== 'mobile' && (
          <Sidebar
            layerManager={layerManagerRef.current}
            surfaceType={surfaceType}
            onSurfaceChange={setSurfaceType}
          />
        )}

        {/* Canvas area */}
        <CanvasStage>
          <div
            ref={canvasWrapperRef}
            style={{ position: 'relative', width: canvasSize.width, height: canvasSize.height }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
          >
            <SurfaceCanvas width={canvasSize.width} height={canvasSize.height} surfaceType={surfaceType} />
            <CanvasStack
              layers={layers}
              width={canvasSize.width}
              height={canvasSize.height}
              displayCanvasRef={displayCanvasRef}
              previewCanvasRef={previewCanvasRef}
            />
            {/* B1: Tracing reference image overlay */}
            {showTracingOverlay && (
              <TracingOverlay
                imageUrl={currentStep!.tracingImageUrl!}
                width={canvasSize.width}
                height={canvasSize.height}
              />
            )}
            <StencilOverlay />
            <GridOverlay width={canvasSize.width} height={canvasSize.height} visible={showGrid} />
          </div>
        </CanvasStage>
      </div>

      {/* Bottom bar (mobile) */}
      {layout === 'mobile' && (
        <BottomBar
          onColorPicker={() => setShowColorModal(true)}
          onBrushSettings={() => setShowBrushModal(true)}
        />
      )}

      {/* Modals */}
      <Modal open={showColorModal} onClose={() => setShowColorModal(false)} title="Color Picker" size="sm">
        <ColorPicker />
      </Modal>
      <Modal open={showBrushModal} onClose={() => setShowBrushModal(false)} title="Brush Settings" size="sm">
        <BrushPanel />
      </Modal>
      <Modal open={showGallery} onClose={() => setShowGallery(false)} title="Gallery" size="lg">
        <Gallery onClose={() => setShowGallery(false)} />
      </Modal>
    </div>
  )
}
