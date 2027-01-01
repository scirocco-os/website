import { drawBoat } from './boat.ts'
import { areaBelow, drawBackground, ease, svg, width } from './canvas.ts'
import { mix, type Theme } from './themes.ts'

// How much of the tint each band takes, from the top.
const bands = {
    dark: {
        tint: '#393552',
        amounts: [0.13, 0.25, 0.4, 0.58, 0.77, 0.58, 0.4, 0.25],
    },
    dawn: {
        tint: '#d7827e',
        amounts: [0.035, 0.07, 0.11, 0.155, 0.2, 0.155, 0.11, 0.07],
    },
}

// The offset goes from the top of the wind, 0, to its bottom, 1.
function windY(x: number, offset: number) {
    const progress = x / width
    const center = 1500 - 760 * ease(progress) + 130 * Math.sin(progress * 5.4 + 0.4)
    const spread = 420 + 1250 * ease(progress)

    return center + (offset - 0.1) * spread
}

export function drawWind(theme: Theme) {
    const { tint, amounts } = bands[theme.name]

    const paths = amounts.map((amount, index) => {
        const color = mix(theme.background, tint, amount)
        const path = areaBelow((x) => {
            return windY(x, index / amounts.length)
        })

        return `<path d="${path}" fill="${color}"/>`
    })

    return svg([
        drawBackground(theme.background),
        ...paths,
        drawBoat(theme, { centerX: width / 2, bottom: 1400, scale: 8 }),
    ])
}
