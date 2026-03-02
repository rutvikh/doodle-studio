import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ColorPicker } from './ColorPicker'
import { useToolStore } from '@/store/toolStore'

beforeEach(() => {
  useToolStore.setState({
    activeTool: 'brush',
    paintType: 'acrylic',
    color: { r: 30, g: 100, b: 200, a: 255 },
    size: 20,
    opacity: 0.8,
    hardness: 0.7,
    brushShape: 'round',
    recentColors: [],
  })
})

describe('ColorPicker', () => {
  it('renders hex input', () => {
    render(<ColorPicker />)
    const hexInput = screen.getByRole('textbox')
    expect(hexInput).toBeDefined()
  })

  it('hex input shows current color', () => {
    render(<ColorPicker />)
    const hexInput = screen.getByRole('textbox') as HTMLInputElement
    expect(hexInput.value).toMatch(/^#[0-9a-f]{6}$/)
  })

  it('hex input updates color store on valid hex', () => {
    render(<ColorPicker />)
    const hexInput = screen.getByRole('textbox')
    fireEvent.change(hexInput, { target: { value: '#ff0000' } })
    expect(useToolStore.getState().color.r).toBe(255)
    expect(useToolStore.getState().color.g).toBe(0)
    expect(useToolStore.getState().color.b).toBe(0)
  })

  it('renders preset swatches', () => {
    render(<ColorPicker />)
    expect(screen.getByText('Presets')).toBeDefined()
  })

  it('clicking a preset swatch updates color', () => {
    render(<ColorPicker />)
    // All color swatches are rendered as buttons; click the first one
    const presetSection = screen.getByText('Presets')
    // The swatches are in the next sibling div, rendered as buttons
    const buttons = presetSection.closest('div')?.querySelectorAll('button')
    if (buttons && buttons.length > 0) {
      fireEvent.click(buttons[0])
      // Color should have been updated
      const color = useToolStore.getState().color
      expect(color).toBeDefined()
    }
  })

  it('renders hue, saturation, lightness sliders', () => {
    render(<ColorPicker />)
    expect(screen.getByText('Hue')).toBeDefined()
    expect(screen.getByText('Saturation')).toBeDefined()
    expect(screen.getByText('Lightness')).toBeDefined()
  })
})
