import { useState, useCallback } from 'react'
import { useToolStore } from '@/store/toolStore'
import { hslToRgb, rgbToHsl, rgbaToHex, hexToRgba } from '@/utils/colorUtils'
import type { RGBAColor } from '@/types'
import { ColorSwatch } from '../ui/ColorSwatch'

const PRESET_COLORS: RGBAColor[] = [
  { r: 239, g: 68, b: 68, a: 255 },    // red
  { r: 249, g: 115, b: 22, a: 255 },   // orange
  { r: 234, g: 179, b: 8, a: 255 },    // yellow
  { r: 34, g: 197, b: 94, a: 255 },    // green
  { r: 59, g: 130, b: 246, a: 255 },   // blue
  { r: 139, g: 92, b: 246, a: 255 },   // purple
  { r: 236, g: 72, b: 153, a: 255 },   // pink
  { r: 20, g: 184, b: 166, a: 255 },   // teal
  { r: 0, g: 0, b: 0, a: 255 },        // black
  { r: 75, g: 85, b: 99, a: 255 },     // dark gray
  { r: 156, g: 163, b: 175, a: 255 },  // gray
  { r: 255, g: 255, b: 255, a: 255 },  // white
]

export function ColorPicker() {
  const { color, setColor, recentColors } = useToolStore()
  const hsl = rgbToHsl(color.r, color.g, color.b)
  const [hue, setHue] = useState(hsl.h)
  const [saturation, setSaturation] = useState(hsl.s)
  const [lightness, setLightness] = useState(hsl.l)
  const [hexInput, setHexInput] = useState(rgbaToHex(color))

  const updateFromHsl = useCallback((h: number, s: number, l: number) => {
    const { r, g, b } = hslToRgb(h, s, l)
    const newColor = { r, g, b, a: color.a }
    setColor(newColor)
    setHexInput(rgbaToHex(newColor))
  }, [color.a, setColor])

  const handleHexInput = (val: string) => {
    setHexInput(val)
    if (/^#[0-9a-fA-F]{6}$/.test(val)) {
      const c = hexToRgba(val)
      setColor(c)
      const h = rgbToHsl(c.r, c.g, c.b)
      setHue(h.h); setSaturation(h.s); setLightness(h.l)
    }
  }

  return (
    <div className="flex flex-col gap-4 p-3">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 rounded-xl border-2 border-gray-200 shadow-inner" style={{ backgroundColor: rgbaToHex(color) }} />
        <input
          type="text"
          value={hexInput}
          onChange={e => handleHexInput(e.target.value)}
          className="flex-1 border border-gray-200 rounded-lg px-2 py-1 text-sm font-mono focus:border-orange-400 outline-none"
          maxLength={7}
        />
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-xs text-gray-500"><span>Hue</span><span>{hue}°</span></div>
          <input type="range" min={0} max={360} value={hue} onChange={e => { const v = +e.target.value; setHue(v); updateFromHsl(v, saturation, lightness) }}
            className="w-full h-3 rounded-full cursor-pointer appearance-none"
            style={{ background: 'linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)' }} />
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-xs text-gray-500"><span>Saturation</span><span>{saturation}%</span></div>
          <input type="range" min={0} max={100} value={saturation} onChange={e => { const v = +e.target.value; setSaturation(v); updateFromHsl(hue, v, lightness) }}
            className="w-full h-3 rounded-full cursor-pointer appearance-none accent-orange-500" />
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-xs text-gray-500"><span>Lightness</span><span>{lightness}%</span></div>
          <input type="range" min={0} max={100} value={lightness} onChange={e => { const v = +e.target.value; setLightness(v); updateFromHsl(hue, saturation, v) }}
            className="w-full h-3 rounded-full cursor-pointer appearance-none accent-orange-500" />
        </div>
      </div>

      <div>
        <div className="text-xs font-semibold text-gray-500 mb-2">Presets</div>
        <div className="flex flex-wrap gap-2">
          {PRESET_COLORS.map((c, i) => (
            <ColorSwatch key={i} color={c} selected={c.r === color.r && c.g === color.g && c.b === color.b} onClick={() => setColor(c)} size="sm" />
          ))}
        </div>
      </div>

      {recentColors.length > 0 && (
        <div>
          <div className="text-xs font-semibold text-gray-500 mb-2">Recent</div>
          <div className="flex flex-wrap gap-2">
            {recentColors.slice(0, 8).map((c, i) => (
              <ColorSwatch key={i} color={c} onClick={() => setColor(c)} size="sm" />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
