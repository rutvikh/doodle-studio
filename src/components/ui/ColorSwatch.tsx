import type { RGBAColor } from '@/types'
import { rgbaToHex } from '@/utils/colorUtils'

interface ColorSwatchProps {
  color: RGBAColor
  selected?: boolean
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
}

const sizes = { sm: 'w-6 h-6', md: 'w-8 h-8', lg: 'w-10 h-10' }

export function ColorSwatch({ color, selected, size = 'md', onClick }: ColorSwatchProps) {
  return (
    <button
      className={`
        ${sizes[size]} rounded-full border-2 transition-all duration-150 active:scale-90
        ${selected ? 'border-gray-800 scale-110 shadow-md' : 'border-white shadow-sm hover:scale-105'}
      `}
      style={{ backgroundColor: rgbaToHex(color) }}
      onClick={onClick}
      aria-label={`Color ${rgbaToHex(color)}`}
    />
  )
}
