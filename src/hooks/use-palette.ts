import { useCallback, useState } from 'react'

export const PALETTES = ['indigo', 'navy', 'cyanotype', 'print'] as const

export type Palette = (typeof PALETTES)[number]

function applyPalette(next: Palette) {
  if (next === 'navy') {
    document.documentElement.removeAttribute('data-palette')
  } else {
    document.documentElement.dataset.palette = next
  }
}

export function usePalette() {
  const [palette, setPaletteState] = useState<Palette>(() =>
    typeof document !== 'undefined' && document.documentElement.dataset.palette
      ? (document.documentElement.dataset.palette as Palette)
      : 'navy',
  )

  const setPalette = useCallback((next: Palette) => {
    applyPalette(next)
    try {
      window.localStorage.setItem('palette', next)
    } catch (error) {
      void error
    }
    setPaletteState(next)
  }, [])

  return { palette, setPalette }
}
