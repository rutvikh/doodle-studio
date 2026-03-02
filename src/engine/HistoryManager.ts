const MAX_HISTORY = 20

export interface HistorySnapshot {
  layerId: string
  imageData: ImageData
}

export class HistoryManager {
  private undoStack: HistorySnapshot[][] = []
  private redoStack: HistorySnapshot[][] = []

  push(snapshots: HistorySnapshot[]): void {
    this.undoStack.push(snapshots)
    if (this.undoStack.length > MAX_HISTORY) {
      this.undoStack.shift()
    }
    this.redoStack = []
  }

  undo(): HistorySnapshot[] | null {
    if (this.undoStack.length === 0) return null
    const snapshots = this.undoStack.pop()!
    this.redoStack.push(snapshots)
    return snapshots
  }

  redo(): HistorySnapshot[] | null {
    if (this.redoStack.length === 0) return null
    const snapshots = this.redoStack.pop()!
    this.undoStack.push(snapshots)
    return snapshots
  }

  canUndo(): boolean { return this.undoStack.length > 0 }
  canRedo(): boolean { return this.redoStack.length > 0 }

  clear(): void {
    this.undoStack = []
    this.redoStack = []
  }

  snapshotLayer(canvas: HTMLCanvasElement, layerId: string): HistorySnapshot {
    const ctx = canvas.getContext('2d')!
    return {
      layerId,
      imageData: ctx.getImageData(0, 0, canvas.width, canvas.height),
    }
  }
}
