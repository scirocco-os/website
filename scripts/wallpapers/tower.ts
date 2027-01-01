import type { ThemeName } from './themes.ts'
import { pathPoint, pointAt, smoothThrough, type Point } from './canvas.ts'

interface TowerColors {
    face: string
    shade: string
    // The side towards the sun.
    lit?: string
    // The light along the top, with the sun behind.
    rim?: string
    // Of the crown, the plinth and the reflection.
    edge: string
    reflectionOpacity: number
}

const colors: Record<ThemeName, TowerColors> = {
    dark: {
        face: '#2a273f',
        shade: '#21202e',
        rim: '#f6c177',
        edge: '#1f1d2e',
        reflectionOpacity: 0.6,
    },
    dawn: {
        face: '#dfdad9',
        shade: '#cecacd',
        lit: '#f4ede8',
        edge: '#9893a5',
        reflectionOpacity: 0.4,
    },
}

// Where the plinth meets the water.
const base = 1440
const centerX = 1180
const scale = 4.2

// Traced from a photo, in its pixels: waterline at y 248, tower across x 157-357.
const photoLeft = 157
const photoWidth = 200
const photoBase = 248

const leftEdge = place([
    [160, 232],
    [161, 200],
    [163, 160],
    [165, 125],
    [166, 108],
])

const crown = place([
    [166, 108],
    [170, 99],
    [180, 95],
    [195, 94],
    [215, 96],
    [240, 102],
    [262, 111],
    [282, 124],
    [300, 139],
    [318, 158],
    [334, 177],
    [347, 190],
    [354, 199],
])

const innerCrown = place([
    [362, 207],
    [348, 205],
    [332, 197],
    [316, 183],
    [298, 166],
    [280, 151],
    [260, 138],
    [238, 128],
    [214, 121],
    [200, 116],
    [192, 108],
    [188, 98],
    [186, 88],
])

const width = photoWidth * scale
const left = placeX(photoLeft)
const top = placeY(80)
const shadeRight = placeX(186)
const litLeft = placeX(288)

const body = bodyPath()
const cap = capPath()

const plinthSize =
    `x="${placeX(154).toFixed(1)}" y="${placeY(232).toFixed(1)}" ` +
    `width="${(206 * scale).toFixed(1)}" height="${((photoBase - 232) * scale).toFixed(1)}"`

// From the photo to the canvas.
function placeX(x: number) {
    return centerX - (photoWidth * scale) / 2 + (x - photoLeft) * scale
}

function placeY(y: number) {
    return base - (photoBase - y) * scale
}

function place(points: Point[]) {
    return points.map(([x, y]): Point => {
        return [placeX(x), placeY(y)]
    })
}

function bodyPath() {
    const [bottomLeft, ...leftPoints] = leftEdge.map(pathPoint)
    const bottomRight = pathPoint([placeX(355), placeY(232)])

    return `M ${bottomLeft} L ${leftPoints.join(' L ')} ${smoothThrough(crown)} L ${bottomRight} Z`
}

// Drawn larger than the tower and clipped to it, so its top follows the crown exactly.
function capPath() {
    const topLeft = pathPoint([placeX(186), placeY(60)])
    const topRight = pathPoint([placeX(370), placeY(60)])
    const start = pathPoint(pointAt(innerCrown, 0))

    return `M ${topLeft} L ${topRight} L ${start} ${smoothThrough(innerCrown)} Z`
}

function drawFace({ face, shade, lit, edge }: TowerColors) {
    const height = (base - top).toFixed(1)
    const y = top.toFixed(1)

    const parts = [`<path d="${body}" fill="${face}"/>`, '<g clip-path="url(#tower-shape)">']

    if (lit !== undefined) {
        parts.push(`<rect x="${litLeft.toFixed(1)}" y="${y}" width="600" height="${height}" fill="${lit}"/>`)
    }

    const shadeX = (left - 20).toFixed(1)
    const shadeWidth = (shadeRight - left + 20).toFixed(1)

    parts.push(
        `<rect x="${shadeX}" y="${y}" width="${shadeWidth}" height="${height}" fill="${shade}"/>`,
        `<path d="${cap}" fill="${edge}"/>`,
        '</g>',
    )

    return parts
}

// The face slides down inside the outline and uncovers a rim of light along the top. The clip
// inside the shifted group follows the shift; the outer one keeps the outline.
function drawBacklitFace(towerColors: TowerColors, rim: string) {
    return [
        `<path d="${body}" fill="${rim}"/>`,
        '<g clip-path="url(#tower-shape)"><g transform="translate(0 16)">',
        ...drawFace(towerColors),
        '</g></g>',
    ]
}

export function drawTower(theme: ThemeName) {
    const towerColors = colors[theme]
    const { rim, edge } = towerColors
    const face = rim === undefined ? drawFace(towerColors) : drawBacklitFace(towerColors, rim)

    const parts = [
        `<clipPath id="tower-shape"><path d="${body}"/></clipPath>`,
        ...face,
        `<rect ${plinthSize} rx="10" fill="${edge}"/>`,
    ]

    return parts.join('\n')
}

// Flattened and cut into strips that fade away from the tower.
export function drawReflection(theme: ThemeName) {
    const { edge, reflectionOpacity } = colors[theme]

    const ripples = Array.from({ length: 10 }, (_, index) => {
        const x = (left - 80).toFixed(0)
        const y = base + index * 30
        const opacity = (1 - index * 0.11).toFixed(2)

        return (
            `<rect x="${x}" y="${y}" width="${(width + 160).toFixed(0)}" height="24" ` +
            `fill="#fff" fill-opacity="${opacity}"/>`
        )
    })

    const parts = [
        `<mask id="ripples" maskUnits="userSpaceOnUse">${ripples.join('')}</mask>`,
        `<g mask="url(#ripples)" opacity="${reflectionOpacity}" fill="${edge}">`,
        `<g transform="translate(0 ${base}) scale(1 -0.42) translate(0 ${-base})">`,
        `<path d="${body}"/>`,
        `<rect ${plinthSize}/>`,
        '</g>',
        '</g>',
    ]

    return parts.join('\n')
}
