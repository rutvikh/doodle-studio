import type { StencilDefinition } from '@/types'

export const STENCIL_LIBRARY: StencilDefinition[] = [
  { id: 'cat', name: 'Cat', category: 'animals', svgPath: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z', viewBox: '0 0 24 24' },
  { id: 'dog', name: 'Dog', category: 'animals', svgPath: 'M4.5 11.5A6.5 6.5 0 0 1 11 5h2a6.5 6.5 0 0 1 6.5 6.5v3A6.5 6.5 0 0 1 13 21h-2a6.5 6.5 0 0 1-6.5-6.5v-3z', viewBox: '0 0 24 24' },
  { id: 'butterfly', name: 'Butterfly', category: 'animals', svgPath: 'M12 3C8 3 4 7 4 11c0 2 1 4 3 5l-1 3h12l-1-3c2-1 3-3 3-5 0-4-4-8-8-8z', viewBox: '0 0 24 24' },
  { id: 'star', name: 'Star', category: 'geometric', svgPath: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z', viewBox: '0 0 24 24' },
  { id: 'heart', name: 'Heart', category: 'geometric', svgPath: 'M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z', viewBox: '0 0 24 24' },
  { id: 'tree', name: 'Tree', category: 'nature', svgPath: 'M17 8C8 10 5.9 16.17 3.82 21h3.48l1-2.7A4.5 4.5 0 0 0 8.5 19c1.27 0 2.4-.5 3.22-1.32L21 8h-4z', viewBox: '0 0 24 24' },
  { id: 'flower', name: 'Flower', category: 'nature', svgPath: 'M12 22c4.97 0 9-4.03 9-9-4.97 0-9 4.03-9 9zm0 0C7.03 22 3 17.97 3 13c4.97 0 9 4.03 9 9zm0-18c4.97 0 9 4.03 9 9-4.97 0-9-4.03-9-9zm0 0C7.03 4 3 8.03 3 13c4.97 0 9-4.03 9-9z', viewBox: '0 0 24 24' },
  { id: 'sun', name: 'Sun', category: 'nature', svgPath: 'M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1z', viewBox: '0 0 24 24' },
]
