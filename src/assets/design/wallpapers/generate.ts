// Subjects stay inside x 480-3360, y 270-1890: that area survives a "cover" crop to 4:3, 16:10 and 21:9.
// Usage: pnpm wallpapers, or node generate.ts [output directory]

import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

type Point = [number, number]

interface Scene {
    name: string
    skyTop: string
    skyBottom: string
    glow: string
    glowOpacity: number
    horizonGlow: string
    horizonGlowOpacity: number
    sun: string
    sunX: number
    sunY: number
    sunRadius: number
    seaFar: string
    seaNear: string
    waveFar: string
    glitter: string
    tower: string
    towerShade: string
    towerLit: string | null
    rim: string | null
    crown: string
    plinth: string
    reflection: string
    reflectionOpacity: number
    mast: string
    sail: string
    hull: string
    gull: string
    shadow: string
    shadowOpacity: number
    windBands: string[]
    gustBands: GustBand[]
}

// The offset places the band between the top of the gust, 0, and its bottom, 1.
interface GustBand {
    offset: number
    color: string
}

interface Wave {
    top: number
    height: number
    wavelength: number
    phase: number
}

interface Rect {
    x: number
    y: number
    width: number
    height: number
}

interface TowerPaths {
    body: string
    cap: string
    left: number
    top: number
    shadeRight: number
    litLeft: number
    plinth: Rect
}

const WIDTH = 3840
const HEIGHT = 2160
const HORIZON = 1240

const TOWER_X = 1180
const TOWER_BASE = 1440
const TOWER_SCALE = 4.2

const BOAT_X = 2860
const BOAT_Y = HORIZON + 78
const BOAT_SCALE = 1.5

const WIND_BOAT_SCALE = 8
const WIND_BOAT_BOTTOM = 1400

// Where the gust is level, so the hull sits flat on it.
const GUST_BOAT_X = 800
const GUST_BOAT_SCALE = 7
const GUST_BOAT_BAND = 1

const DARK: Scene = {
    name: 'dark',
    skyTop: '#191724',
    skyBottom: '#26233a',
    glow: '#f6c177',
    glowOpacity: 0.22,
    horizonGlow: '#ebbcba',
    horizonGlowOpacity: 0.1,
    sun: '#f6c177',
    sunX: 1720,
    sunY: HORIZON - 150,
    sunRadius: 250,
    seaFar: '#393552',
    seaNear: '#191724',
    waveFar: '#2a273f',
    glitter: '#f6c177',
    tower: '#2a273f',
    towerShade: '#21202e',
    towerLit: null,
    rim: '#f6c177',
    crown: '#1f1d2e',
    plinth: '#1f1d2e',
    reflection: '#1f1d2e',
    reflectionOpacity: 0.6,
    mast: '#ebbcba',
    sail: '#f6c177',
    hull: '#eb6f92',
    gull: '#6e6a86',
    shadow: '#000000',
    shadowOpacity: 0.3,
    windBands: windBands('#191724', '#393552', [0.13, 0.25, 0.4, 0.58, 0.77, 0.58, 0.4, 0.25]),
    gustBands: [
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
}

const DAWN: Scene = {
    name: 'dawn',
    skyTop: '#faf4ed',
    skyBottom: '#f2e9e1',
    glow: '#ea9d34',
    glowOpacity: 0.14,
    horizonGlow: '#d7827e',
    horizonGlowOpacity: 0.08,
    sun: '#ea9d34',
    sunX: 2380,
    sunY: HORIZON - 520,
    sunRadius: 160,
    seaFar: '#e9e3e1',
    seaNear: '#b9b4be',
    waveFar: '#dfdad9',
    glitter: '#ea9d34',
    tower: '#dfdad9',
    towerShade: '#cecacd',
    towerLit: '#f4ede8',
    rim: null,
    crown: '#9893a5',
    plinth: '#9893a5',
    reflection: '#9893a5',
    reflectionOpacity: 0.4,
    mast: '#d7827e',
    sail: '#ea9d34',
    hull: '#b4637a',
    gull: '#9893a5',
    shadow: '#575279',
    shadowOpacity: 0.14,
    windBands: windBands('#faf4ed', '#d7827e', [0.035, 0.07, 0.11, 0.155, 0.2, 0.155, 0.11, 0.07]),
    gustBands: [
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

const WAVES: Wave[] = [
    { top: 1620, height: 6, wavelength: 520, phase: 0.4 },
    { top: 1710, height: 10, wavelength: 820, phase: 2.0 },
    { top: 1820, height: 16, wavelength: 1200, phase: 3.6 },
    { top: 1950, height: 22, wavelength: 1700, phase: 5.1 },
    { top: 2090, height: 30, wavelength: 2400, phase: 1.3 },
]

// Traced from a photo, in its pixels: waterline at y 248, tower across x 157-357.
const TOWER_PHOTO_LEFT = 157
const TOWER_PHOTO_WIDTH = 200
const TOWER_PHOTO_BASE = 248

const TOWER_LEFT_EDGE: Point[] = [
    [160, 232],
    [161, 200],
    [163, 160],
    [165, 125],
    [166, 108],
]

const TOWER_CROWN: Point[] = [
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
]

const TOWER_CROWN_INNER: Point[] = [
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
]

function hexChannels(color: string) {
    return [1, 3, 5].map((index) => {
        return Number.parseInt(color.slice(index, index + 2), 16)
    })
}

function mix(colorA: string, colorB: string, amount: number) {
    const channelsA = hexChannels(colorA)
    const channelsB = hexChannels(colorB)

    const mixed = channelsA.map((a, index) => {
        const b = channelsB[index] ?? a
        return Math.round(a + (b - a) * amount)
    })

    const hex = mixed.map((channel) => {
        return channel.toString(16).padStart(2, '0')
    })

    return `#${hex.join('')}`
}

function windBands(background: string, tint: string, amounts: number[]) {
    return amounts.map((amount) => {
        return mix(background, tint, amount)
    })
}

function pointAt(points: Point[], index: number): Point {
    const clamped = Math.min(Math.max(index, 0), points.length - 1)
    const point = points[clamped]

    if (point === undefined) {
        throw new Error('No points to draw through')
    }

    return point
}

function pathPoint(point: Point) {
    return `${point[0].toFixed(1)} ${point[1].toFixed(1)}`
}

function smoothThrough(points: Point[]) {
    const segments: string[] = []

    for (let index = 0; index < points.length - 1; index++) {
        const previous = pointAt(points, index - 1)
        const start = pointAt(points, index)
        const end = pointAt(points, index + 1)
        const following = pointAt(points, index + 2)

        const control1: Point = [start[0] + (end[0] - previous[0]) / 6, start[1] + (end[1] - previous[1]) / 6]
        const control2: Point = [end[0] - (following[0] - start[0]) / 6, end[1] - (following[1] - start[1]) / 6]

        segments.push(`C ${pathPoint(control1)} ${pathPoint(control2)} ${pathPoint(end)}`)
    }

    return segments.join(' ')
}

function waveY(x: number, wave: Wave) {
    const angle = (x / wave.wavelength) * 2 * Math.PI + wave.phase

    return wave.top - wave.height * (Math.sin(angle) + 0.25 * Math.sin(2 * angle + 1.2))
}

// Everything below the line, down to the bottom of the image.
function areaBelow(lineY: (x: number) => number) {
    const step = 40
    const points: string[] = []

    for (let x = -step; x < WIDTH + 2 * step; x += step) {
        points.push(`${x} ${lineY(x).toFixed(1)}`)
    }

    return `M ${points.join(' L ')} L ${WIDTH + 2 * step} ${HEIGHT} L ${-step} ${HEIGHT} Z`
}

function wavePath(wave: Wave) {
    return areaBelow((x) => {
        return waveY(x, wave)
    })
}

function shadowFilter(scene: Scene) {
    return `<filter id="shadow" x="-5%" y="-20%" width="110%" height="140%">
<feDropShadow dx="0" dy="-4" stdDeviation="18" flood-color="${scene.shadow}" flood-opacity="${scene.shadowOpacity}"/>
</filter>`
}

function defs(scene: Scene) {
    const shadow = scene.shadow
    const opacity = scene.shadowOpacity

    return `<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${scene.skyTop}"/>
<stop offset="1" stop-color="${scene.skyBottom}"/>
</linearGradient>
<radialGradient id="glow" cx="${scene.sunX}" cy="${scene.sunY}" r="1500" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="${scene.glow}" stop-opacity="${scene.glowOpacity}"/>
<stop offset="1" stop-color="${scene.glow}" stop-opacity="0"/>
</radialGradient>
<linearGradient id="horizon-glow" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${scene.horizonGlow}" stop-opacity="0"/>
<stop offset="1" stop-color="${scene.horizonGlow}" stop-opacity="${scene.horizonGlowOpacity}"/>
</linearGradient>
<linearGradient id="reflection-fade" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#fff" stop-opacity="1"/>
<stop offset="1" stop-color="#fff" stop-opacity="0"/>
</linearGradient>
${shadowFilter(scene)}
<filter id="shadow-small" x="-30%" y="-30%" width="160%" height="160%">
<feDropShadow dx="0" dy="3" stdDeviation="6" flood-color="${shadow}" flood-opacity="${opacity}"/>
</filter>
</defs>`
}

function sky() {
    return [
        `<rect width="${WIDTH}" height="${HORIZON}" fill="url(#sky)"/>`,
        `<rect y="${HORIZON - 420}" width="${WIDTH}" height="420" fill="url(#horizon-glow)"/>`,
        `<rect width="${WIDTH}" height="${HORIZON}" fill="url(#glow)"/>`,
    ].join('\n')
}

function sun(scene: Scene) {
    const x = scene.sunX
    const y = scene.sunY
    const radius = scene.sunRadius

    return [
        `<clipPath id="above-horizon"><rect width="${WIDTH}" height="${HORIZON}"/></clipPath>`,
        '<g clip-path="url(#above-horizon)">',
        `<circle cx="${x}" cy="${y}" r="${(radius * 1.45).toFixed(0)}" fill="${scene.sun}" fill-opacity="0.12"/>`,
        `<circle cx="${x}" cy="${y}" r="${radius}" fill="${scene.sun}"/>`,
        '</g>',
    ].join('\n')
}

function gulls(scene: Scene) {
    const birds = [
        { x: 1420, y: 600, scale: 1.0 },
        { x: 1560, y: 530, scale: 0.7 },
    ]

    const strokes = birds.map(({ x, y, scale }) => {
        const span = 46 * scale
        const lift = 24 * scale
        const arc = `q ${(span / 2).toFixed(0)} ${(-lift).toFixed(0)} ${span.toFixed(0)} 0`

        return (
            `<path d="M ${(x - span).toFixed(0)} ${y.toFixed(0)} ${arc} ${arc}" fill="none" stroke="${scene.gull}" ` +
            `stroke-width="${(9 * scale).toFixed(0)}" stroke-linecap="round" stroke-linejoin="round"/>`
        )
    })

    return strokes.join('\n')
}

function towerPaths(): TowerPaths {
    const scale = TOWER_SCALE
    const left = TOWER_X - (TOWER_PHOTO_WIDTH * scale) / 2

    function toCanvas([x, y]: Point): Point {
        return [left + (x - TOWER_PHOTO_LEFT) * scale, TOWER_BASE - (TOWER_PHOTO_BASE - y) * scale]
    }

    const leftEdge = TOWER_LEFT_EDGE.map(toCanvas)
    const crown = TOWER_CROWN.map(toCanvas)
    const crownInner = TOWER_CROWN_INNER.map(toCanvas)
    const rightBottom = toCanvas([355, 232])

    const leftLine = leftEdge.slice(1).map((point) => {
        return `L ${pathPoint(point)}`
    })
    const body =
        `M ${pathPoint(pointAt(leftEdge, 0))} ${leftLine.join(' ')} ` +
        `${smoothThrough(crown)} L ${pathPoint(rightBottom)} Z`

    // Drawn larger than the tower and clipped to it, so its top follows the crown exactly.
    const capTopLeft = toCanvas([186, 60])
    const capTopRight = toCanvas([370, 60])
    const cap =
        `M ${pathPoint(capTopLeft)} L ${pathPoint(capTopRight)} ` +
        `L ${pathPoint(pointAt(crownInner, 0))} ${smoothThrough(crownInner)} Z`

    const plinthTopLeft = toCanvas([154, 232])

    return {
        body,
        cap,
        left,
        top: toCanvas([0, 80])[1],
        shadeRight: toCanvas([186, 0])[0],
        litLeft: toCanvas([288, 0])[0],
        plinth: {
            x: plinthTopLeft[0],
            y: plinthTopLeft[1],
            width: 206 * scale,
            height: (TOWER_PHOTO_BASE - 232) * scale,
        },
    }
}

function rectAttributes(rect: Rect) {
    return (
        `x="${rect.x.toFixed(1)}" y="${rect.y.toFixed(1)}" ` +
        `width="${rect.width.toFixed(1)}" height="${rect.height.toFixed(1)}"`
    )
}

function tower(scene: Scene) {
    const paths = towerPaths()
    const { body, top, left } = paths
    const height = TOWER_BASE - top

    const face = [`<path d="${body}" fill="${scene.tower}"/>`, '<g clip-path="url(#tower-shape)">']

    if (scene.towerLit !== null) {
        face.push(
            `<rect x="${paths.litLeft.toFixed(1)}" y="${top.toFixed(1)}" width="600" height="${height.toFixed(1)}" ` +
                `fill="${scene.towerLit}"/>`,
        )
    }

    face.push(
        `<rect x="${(left - 20).toFixed(1)}" y="${top.toFixed(1)}" width="${(paths.shadeRight - left + 20).toFixed(1)}" ` +
            `height="${height.toFixed(1)}" fill="${scene.towerShade}"/>`,
    )
    face.push(`<path d="${paths.cap}" fill="${scene.crown}"/>`)
    face.push('</g>')

    const parts = [`<clipPath id="tower-shape"><path d="${body}"/></clipPath>`]

    if (scene.rim !== null) {
        // Backlight: the face slides down inside the outline and uncovers a gold rim along the top.
        // The clip inside the shifted group follows the shift; the outer one keeps the outline.
        parts.push(`<path d="${body}" fill="${scene.rim}"/>`)
        parts.push('<g clip-path="url(#tower-shape)"><g transform="translate(0 16)">')
        parts.push(...face)
        parts.push('</g></g>')
    } else {
        parts.push(...face)
    }

    parts.push(`<rect ${rectAttributes(paths.plinth)} rx="10" fill="${scene.plinth}"/>`)

    return parts.join('\n')
}

function towerReflection(scene: Scene) {
    const paths = towerPaths()
    const towerWidth = TOWER_PHOTO_WIDTH * TOWER_SCALE
    const squash = 0.42
    const ripples: string[] = []

    for (let index = 0; index < 10; index++) {
        const y = TOWER_BASE + index * 30
        const opacity = Math.max(1 - index * 0.11, 0)

        ripples.push(
            `<rect x="${(paths.left - 80).toFixed(0)}" y="${y}" width="${(towerWidth + 160).toFixed(0)}" height="24" ` +
                `fill="#fff" fill-opacity="${opacity.toFixed(2)}"/>`,
        )
    }

    const mirrored = `translate(0 ${TOWER_BASE}) scale(1 ${-squash}) translate(0 ${-TOWER_BASE})`

    return [
        `<mask id="ripples" maskUnits="userSpaceOnUse">${ripples.join('')}</mask>`,
        `<g mask="url(#ripples)" opacity="${scene.reflectionOpacity}" fill="${scene.reflection}">`,
        `<g transform="${mirrored}">`,
        `<path d="${paths.body}"/>`,
        `<rect ${rectAttributes(paths.plinth)}/>`,
        '</g>',
        '</g>',
    ].join('\n')
}

function glitter(scene: Scene, top: number, band: number, index: number) {
    const x = scene.sunX
    // Fixed instead of random, so renders stay identical.
    const pattern = [
        { offset: -0.18, lengthShare: 0.6, row: 0 },
        { offset: 0.3, lengthShare: 0.3, row: 1 },
        { offset: -0.02, lengthShare: 0.85, row: 2 },
    ]
    const spread = 160 + index * 70
    const thickness = 9 + index * 2
    const opacity = 0.8 - index * 0.13

    const dashes = pattern.map(({ offset, lengthShare, row }) => {
        const y = top + 16 + row * (band / 3)
        const length = spread * lengthShare
        const startX = x + offset * spread * 1.6 - length / 2

        return (
            `<rect x="${startX.toFixed(0)}" y="${y.toFixed(0)}" width="${length.toFixed(0)}" height="${thickness}" ` +
            `rx="${thickness / 2}" fill="${scene.glitter}" fill-opacity="${opacity.toFixed(2)}"/>`
        )
    })

    return dashes.join('\n')
}

// In the coordinates of the logo: the hull is centred on x 62 and its bottom is at y 104.
function boatShapes(scene: Scene) {
    return (
        `<rect x="60" y="34" width="5" height="60" rx="2.5" fill="${scene.mast}"/>` +
        `<path d="M38 44 L98 19 Q102 62 66 88 Q52 66 38 44 Z" fill="${scene.sail}"/>` +
        `<path d="M33 46 L101 17" fill="none" stroke="${scene.mast}" stroke-width="4" stroke-linecap="round"/>` +
        `<path d="M26 92 H98 Q94 104 82 104 H40 Q30 104 26 92 Z" fill="${scene.hull}"/>`
    )
}

function boat(scene: Scene) {
    const x = BOAT_X - 62.5 * BOAT_SCALE
    const y = BOAT_Y - 104 * BOAT_SCALE
    const transform = `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${BOAT_SCALE})`

    return `<g transform="${transform}" filter="url(#shadow-small)">${boatShapes(scene)}</g>`
}

function largeBoat(scene: Scene, centerX: number, bottom: number, scale: number) {
    const x = centerX - 62 * scale
    const y = bottom - 104 * scale

    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${scale})">${boatShapes(scene)}</g>`
}

function waves(scene: Scene) {
    const parts: string[] = []

    WAVES.forEach((wave, index) => {
        const amount = index / (WAVES.length - 1)
        const color = mix(scene.waveFar, scene.seaNear, amount)
        const nextTop = WAVES[index + 1]?.top ?? HEIGHT

        parts.push(`<path d="${wavePath(wave)}" fill="${color}" filter="url(#shadow)"/>`)
        parts.push(glitter(scene, wave.top, (nextTop - wave.top) * 0.6, index + 1))
    })

    return parts
}

function svg(parts: string[]) {
    const open = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">`

    return `${[open, ...parts, '</svg>'].join('\n')}\n`
}

function torrePali(scene: Scene) {
    return svg([
        defs(scene),
        sky(),
        sun(scene),
        gulls(scene),
        `<rect y="${HORIZON}" width="${WIDTH}" height="${HEIGHT - HORIZON}" fill="${scene.seaFar}"/>`,
        glitter(scene, HORIZON, 140, 0),
        towerReflection(scene),
        boat(scene),
        `<g filter="url(#shadow)">${tower(scene)}</g>`,
        ...waves(scene),
    ])
}

// From 0 to 1, slow at both ends.
function ease(amount: number) {
    const clamped = Math.min(Math.max(amount, 0), 1)

    return clamped * clamped * (3 - 2 * clamped)
}

function windY(x: number, offset: number) {
    const progress = x / WIDTH
    const center = 1500 - 760 * ease(progress) + 130 * Math.sin(progress * 5.4 + 0.4)
    const spread = 420 + 1250 * ease(progress)

    return center + (offset - 0.1) * spread
}

function wind(scene: Scene) {
    const bands = scene.windBands.map((color, index) => {
        const offset = index / scene.windBands.length
        const path = areaBelow((x) => {
            return windY(x, offset)
        })

        return `<path d="${path}" fill="${color}"/>`
    })

    return svg([
        `<rect width="${WIDTH}" height="${HEIGHT}" fill="${scene.skyTop}"/>`,
        ...bands,
        largeBoat(scene, WIDTH / 2, WIND_BOAT_BOTTOM, WIND_BOAT_SCALE),
    ])
}

function gustY(x: number, offset: number, index: number) {
    const progress = x / WIDTH
    const rise = ease((progress - 0.2) / 0.95)
    const center = 1590 - 760 * rise + 90 * Math.sin(progress * Math.PI * 1.5 + 0.1)
    const spread = 300 + 1150 * ease(progress * 0.9)
    const ripple = 22 * Math.sin(progress * 5 + index * 0.55)

    return center + (offset - 0.25) * spread + ripple
}

function gust(scene: Scene) {
    const parts = [
        `<defs>\n${shadowFilter(scene)}\n</defs>`,
        `<rect width="${WIDTH}" height="${HEIGHT}" fill="${scene.skyTop}"/>`,
    ]

    scene.gustBands.forEach(({ offset, color }, index) => {
        if (index === GUST_BOAT_BAND) {
            const waterline = gustY(GUST_BOAT_X, offset, index)
            parts.push(largeBoat(scene, GUST_BOAT_X, waterline + 14, GUST_BOAT_SCALE))
        }

        const path = areaBelow((x) => {
            return gustY(x, offset, index)
        })

        parts.push(`<path d="${path}" fill="${color}" filter="url(#shadow)"/>`)
    })

    return svg(parts)
}

function main() {
    const outputDirectory = process.argv[2] ?? fileURLToPath(new URL('.', import.meta.url))
    mkdirSync(outputDirectory, { recursive: true })

    const wallpapers = [
        { name: 'wind', draw: wind },
        { name: 'gust', draw: gust },
        { name: 'torre-pali', draw: torrePali },
    ]

    for (const { name, draw } of wallpapers) {
        for (const scene of [DARK, DAWN]) {
            const path = join(outputDirectory, `scirocco-${name}-${scene.name}.svg`)
            writeFileSync(path, draw(scene))
            console.log(path)
        }
    }
}

main()
