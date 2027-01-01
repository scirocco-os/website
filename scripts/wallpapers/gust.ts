import { drawBoat } from './boat.ts'
import { areaBelow, drawBackground, ease, shadowFilter, svg, width } from './canvas.ts'
import { mix, type Theme } from './themes.ts'

// The offset places a band between the top of the gust, 0, and its bottom, 1.
const bands = {
    dark: [
        { offset: 0, color: '#1f1d2e' },
        { offset: 0.15, color: '#26233a' },
        { offset: 0.29, color: '#312d47' },
        { offset: 0.41, color: mix('#393552', '#eb6f92', 0.22) },
        { offset: 0.49, color: mix('#393552', '#eb6f92', 0.62) },
        { offset: 0.56, color: '#ebbcba' },
        { offset: 0.61, color: '#f6c177' },
        { offset: 0.71, color: mix('#393552', '#eb6f92', 0.3) },
        { offset: 0.8, color: '#2a273f' },
        { offset: 0.91, color: '#1f1d2e' },
    ],
    dawn: [
        { offset: 0, color: '#f6eee6' },
        { offset: 0.15, color: '#f2e9e1' },
        { offset: 0.29, color: '#e9e3e1' },
        { offset: 0.41, color: mix('#f2e9e1', '#d7827e', 0.28) },
        { offset: 0.49, color: mix('#f2e9e1', '#d7827e', 0.75) },
        { offset: 0.56, color: mix('#f2e9e1', '#d7827e', 0.35) },
        { offset: 0.61, color: '#ea9d34' },
        { offset: 0.71, color: mix('#dfdad9', '#b4637a', 0.35) },
        { offset: 0.8, color: '#dfdad9' },
        { offset: 0.91, color: '#e9e3e1' },
    ],
}

// Where the gust is level, so the hull sits flat on it.
const boatX = 800
// The boat is behind this band and in front of the one above it.
const boatBand = 1

function gustY(x: number, offset: number, index: number) {
    const progress = x / width
    const rise = ease((progress - 0.2) / 0.95)
    const center = 1590 - 760 * rise + 90 * Math.sin(progress * Math.PI * 1.5 + 0.1)
    const spread = 300 + 1150 * ease(progress * 0.9)
    const ripple = 22 * Math.sin(progress * 5 + index * 0.55)

    return center + (offset - 0.25) * spread + ripple
}

export function drawGust(theme: Theme) {
    const parts = bands[theme.name].flatMap(({ offset, color }, index) => {
        const path = areaBelow((x) => {
            return gustY(x, offset, index)
        })
        const band = `<path d="${path}" fill="${color}" filter="url(#shadow)"/>`

        if (index !== boatBand) {
            return [band]
        }

        const waterline = gustY(boatX, offset, index)
        const boat = drawBoat(theme, { centerX: boatX, bottom: waterline + 14, scale: 7 })

        return [boat, band]
    })

    return svg([`<defs>\n${shadowFilter(theme)}\n</defs>`, drawBackground(theme.background), ...parts])
}
