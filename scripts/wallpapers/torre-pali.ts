import { drawBoat } from './boat.ts'
import { areaBelow, height, shadowFilter, svg, width } from './canvas.ts'
import { mix, type Theme, type ThemeName } from './themes.ts'
import { drawReflection, drawTower } from './tower.ts'

interface Scene {
    skyBottom: string
    horizonGlow: string
    horizonGlowOpacity: number
    // Also the colour of its glow and of the glitter on the sea.
    sun: string
    sunX: number
    sunY: number
    sunRadius: number
    sunGlowOpacity: number
    gull: string
    sea: string
    // From the wave next to the sea to the closest one.
    waveFar: string
    waveNear: string
}

interface Wave {
    top: number
    height: number
    wavelength: number
    phase: number
}

const horizon = 1240

const scenes: Record<ThemeName, Scene> = {
    dark: {
        skyBottom: '#26233a',
        horizonGlow: '#ebbcba',
        horizonGlowOpacity: 0.1,
        sun: '#f6c177',
        sunX: 1720,
        sunY: horizon - 150,
        sunRadius: 250,
        sunGlowOpacity: 0.22,
        gull: '#6e6a86',
        sea: '#393552',
        waveFar: '#2a273f',
        waveNear: '#191724',
    },
    dawn: {
        skyBottom: '#f2e9e1',
        horizonGlow: '#d7827e',
        horizonGlowOpacity: 0.08,
        sun: '#ea9d34',
        sunX: 2380,
        sunY: horizon - 520,
        sunRadius: 160,
        sunGlowOpacity: 0.14,
        gull: '#9893a5',
        sea: '#e9e3e1',
        waveFar: '#dfdad9',
        waveNear: '#b9b4be',
    },
}

const gulls = [
    { x: 1420, y: 600, scale: 1 },
    { x: 1560, y: 530, scale: 0.7 },
]

const waves: Wave[] = [
    { top: 1620, height: 6, wavelength: 520, phase: 0.4 },
    { top: 1710, height: 10, wavelength: 820, phase: 2 },
    { top: 1820, height: 16, wavelength: 1200, phase: 3.6 },
    { top: 1950, height: 22, wavelength: 1700, phase: 5.1 },
    { top: 2090, height: 30, wavelength: 2400, phase: 1.3 },
]

function definitions(theme: Theme, scene: Scene) {
    const { shadow } = theme

    return `<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${theme.background}"/>
<stop offset="1" stop-color="${scene.skyBottom}"/>
</linearGradient>
<radialGradient id="glow" cx="${scene.sunX}" cy="${scene.sunY}" r="1500" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="${scene.sun}" stop-opacity="${scene.sunGlowOpacity}"/>
<stop offset="1" stop-color="${scene.sun}" stop-opacity="0"/>
</radialGradient>
<linearGradient id="horizon-glow" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${scene.horizonGlow}" stop-opacity="0"/>
<stop offset="1" stop-color="${scene.horizonGlow}" stop-opacity="${scene.horizonGlowOpacity}"/>
</linearGradient>
${shadowFilter(theme)}
<filter id="shadow-small" x="-30%" y="-30%" width="160%" height="160%">
<feDropShadow dx="0" dy="3" stdDeviation="6" flood-color="${shadow.color}" flood-opacity="${shadow.opacity}"/>
</filter>
</defs>`
}

function drawSky() {
    return [
        `<rect width="${width}" height="${horizon}" fill="url(#sky)"/>`,
        `<rect y="${horizon - 420}" width="${width}" height="420" fill="url(#horizon-glow)"/>`,
        `<rect width="${width}" height="${horizon}" fill="url(#glow)"/>`,
    ]
}

function drawSun({ sun, sunX, sunY, sunRadius }: Scene) {
    const haloRadius = (sunRadius * 1.45).toFixed(0)

    return [
        `<clipPath id="above-horizon"><rect width="${width}" height="${horizon}"/></clipPath>`,
        '<g clip-path="url(#above-horizon)">',
        `<circle cx="${sunX}" cy="${sunY}" r="${haloRadius}" fill="${sun}" fill-opacity="0.12"/>`,
        `<circle cx="${sunX}" cy="${sunY}" r="${sunRadius}" fill="${sun}"/>`,
        '</g>',
    ]
}

function drawGulls({ gull }: Scene) {
    return gulls.map(({ x, y, scale }) => {
        const span = 46 * scale
        const lift = 24 * scale
        const wing = `q ${(span / 2).toFixed(0)} ${(-lift).toFixed(0)} ${span.toFixed(0)} 0`

        return (
            `<path d="M ${(x - span).toFixed(0)} ${y} ${wing} ${wing}" fill="none" stroke="${gull}" ` +
            `stroke-width="${(9 * scale).toFixed(0)}" stroke-linecap="round" stroke-linejoin="round"/>`
        )
    })
}

// Three dashes of sunlight on a strip of sea: wider and fainter from the horizon, 0, to the closest strip.
function drawGlitter({ sun, sunX }: Scene, top: number, stripHeight: number, strip: number) {
    const spread = 160 + strip * 70
    const thickness = 9 + strip * 2
    const opacity = (0.8 - strip * 0.13).toFixed(2)

    // Fixed instead of random, so the drawing never changes.
    const dashes = [
        { offset: -0.18, lengthShare: 0.6 },
        { offset: 0.3, lengthShare: 0.3 },
        { offset: -0.02, lengthShare: 0.85 },
    ]

    return dashes.map(({ offset, lengthShare }, row) => {
        const length = spread * lengthShare
        const x = sunX + offset * spread * 1.6 - length / 2
        const y = top + 16 + (row * stripHeight) / 3

        return (
            `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${length.toFixed(0)}" height="${thickness}" ` +
            `rx="${thickness / 2}" fill="${sun}" fill-opacity="${opacity}"/>`
        )
    })
}

function waveY(x: number, wave: Wave) {
    const angle = (x / wave.wavelength) * 2 * Math.PI + wave.phase

    return wave.top - wave.height * (Math.sin(angle) + 0.25 * Math.sin(2 * angle + 1.2))
}

function drawWaves(scene: Scene) {
    return waves.flatMap((wave, index) => {
        const color = mix(scene.waveFar, scene.waveNear, index / (waves.length - 1))
        const nextTop = waves[index + 1]?.top ?? height
        const path = areaBelow((x) => {
            return waveY(x, wave)
        })

        return [
            `<path d="${path}" fill="${color}" filter="url(#shadow)"/>`,
            ...drawGlitter(scene, wave.top, (nextTop - wave.top) * 0.6, index + 1),
        ]
    })
}

export function drawTorrePali(theme: Theme) {
    const scene = scenes[theme.name]
    const boat = { centerX: 2859.25, bottom: horizon + 78, scale: 1.5, filter: 'shadow-small' }

    return svg([
        definitions(theme, scene),
        ...drawSky(),
        ...drawSun(scene),
        ...drawGulls(scene),
        `<rect y="${horizon}" width="${width}" height="${height - horizon}" fill="${scene.sea}"/>`,
        ...drawGlitter(scene, horizon, 140, 0),
        drawReflection(theme.name),
        drawBoat(theme, boat),
        `<g filter="url(#shadow)">${drawTower(theme.name)}</g>`,
        ...drawWaves(scene),
    ])
}
