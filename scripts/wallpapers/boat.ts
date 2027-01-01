import type { Theme } from './themes.ts'

interface Placement {
    centerX: number
    bottom: number
    scale: number
    filter?: string
}

// The boat of the logo, in its coordinates: the hull is centred on x 62 and its bottom is at y 104.
export function drawBoat({ boat }: Theme, { centerX, bottom, scale, filter }: Placement) {
    const x = centerX - 62 * scale
    const y = bottom - 104 * scale
    const transform = `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${scale})`
    const filterAttribute = filter === undefined ? '' : ` filter="url(#${filter})"`

    return (
        `<g transform="${transform}"${filterAttribute}>` +
        `<rect x="60" y="34" width="5" height="60" rx="2.5" fill="${boat.mast}"/>` +
        `<path d="M38 44 L98 19 Q102 62 66 88 Q52 66 38 44 Z" fill="${boat.sail}"/>` +
        `<path d="M33 46 L101 17" fill="none" stroke="${boat.mast}" stroke-width="4" stroke-linecap="round"/>` +
        `<path d="M26 92 H98 Q94 104 82 104 H40 Q30 104 26 92 Z" fill="${boat.hull}"/>` +
        '</g>'
    )
}
