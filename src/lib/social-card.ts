import type { OgImageRenderer } from '@jaamd/site'
import outfitMedium from '@fontsource/outfit/files/outfit-latin-500-normal.woff?inline'
import outfitSemibold from '@fontsource/outfit/files/outfit-latin-600-normal.woff?inline'
import satori from 'satori'
import sharp from 'sharp'
import logoSvg from '#assets/design/logo/scirocco-icon-dark.svg?raw'
import wallpaperSvg from '#assets/design/wallpapers/scirocco-torre-pali-dark.svg?raw'

// The picture a page shows when it is shared: the wallpaper, with a title.

const width = 1200
const height = 630
const textColor = '#e0def4'

// The title stays to the right of the sun and above the boat.
const titleSizes = {
    regular: { fontSize: 60, maxWidth: 540, lineClamp: 3 },
    long: { fontSize: 46, maxWidth: 510, lineClamp: 4 },
}
const longTitleLength = 40

const shade = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
        <linearGradient id="shade" x2="0" y2="0.45">
            <stop stop-color="#191724" stop-opacity="0.85" />
            <stop offset="1" stop-color="#191724" stop-opacity="0" />
        </linearGradient>
        <rect width="100%" height="100%" fill="url(#shade)" />
    </svg>
`

const fonts = [
    { name: 'Outfit', data: fontData(outfitMedium), weight: 500 as const },
    { name: 'Outfit', data: fontData(outfitSemibold), weight: 600 as const },
]

let background: Promise<Buffer> | undefined

function fontData(dataUri: string) {
    const base64 = dataUri.slice(dataUri.indexOf(',') + 1)

    return Buffer.from(base64, 'base64')
}

async function drawBackground() {
    const wallpaper = await sharp(Buffer.from(wallpaperSvg)).resize({ width }).toBuffer({ resolveWithObject: true })
    const top = Math.round((wallpaper.info.height - height) * 0.7)

    return sharp(wallpaper.data)
        .extract({ left: 0, top, width, height })
        .composite([{ input: Buffer.from(shade) }])
        .png()
        .toBuffer()
}

// The object form of JSX, which satori takes too.
function element(type: string, props: Record<string, unknown>) {
    return { type, props, key: null }
}

function drawText(title: string) {
    const { fontSize, maxWidth, lineClamp } = title.length > longTitleLength ? titleSizes.long : titleSizes.regular

    const logo = element('img', {
        src: `data:image/svg+xml;base64,${Buffer.from(logoSvg).toString('base64')}`,
        width: 56,
        height: 56,
    })

    const brand = element('div', {
        style: { display: 'flex', alignItems: 'center', gap: 14, fontSize: 40, fontWeight: 500, letterSpacing: -0.8 },
        children: [logo, 'scirocco'],
    })

    const heading = element('div', {
        style: {
            display: 'block',
            maxWidth,
            fontSize,
            fontWeight: 600,
            lineHeight: 1.08,
            letterSpacing: fontSize * -0.02,
            textAlign: 'right',
            lineClamp,
        },
        children: title,
    })

    const card = element('div', {
        style: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: 18,
            width,
            height,
            boxSizing: 'border-box',
            padding: '56px 64px',
            color: textColor,
            fontFamily: 'Outfit',
        },
        children: [brand, heading],
    })

    return satori(card, { width, height, fonts })
}

export async function drawSocialCard(title: string) {
    background ??= drawBackground()

    const text = await drawText(title)

    // Dithering would speckle the sea.
    return sharp(await background)
        .composite([{ input: Buffer.from(text) }])
        .png({ palette: true, dither: 0 })
        .toBuffer()
}

// JAAMD draws one for each news page.
const renderNewsCard: OgImageRenderer = ({ title }) => {
    return drawSocialCard(title)
}

export default renderNewsCard
