import { BaseTool, type ToolContext } from './BaseTool'

export class EyedropperTool extends BaseTool {
  onPickColor?: (r: number, g: number, b: number, a: number) => void

  onPointerDown(x: number, y: number, _pressure: number, ctx: ToolContext): void {
    this.sample(x, y, ctx)
  }

  onPointerMove(x: number, y: number, _pressure: number, ctx: ToolContext): void {
    this.sample(x, y, ctx)
  }

  onPointerUp(_x: number, _y: number, _ctx: ToolContext): void {}

  private sample(x: number, y: number, ctx: ToolContext): void {
    if (!ctx.displayCanvas) return
    const dc = ctx.displayCanvas.getContext('2d')!
    const pixel = dc.getImageData(Math.floor(x), Math.floor(y), 1, 1).data
    this.onPickColor?.(pixel[0], pixel[1], pixel[2], pixel[3])
  }
}
