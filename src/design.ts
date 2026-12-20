import sharp from 'sharp'

// The design files themselves, read at build time: the page and the downloads come from them.
const logoSources = import.meta.glob<string>('/design/logo/*.svg', { query: '?raw', import: 'default', eager: true })
const wallpaperSources = import.meta.glob<string>('/design/wallpapers/*.svg', {
    query: '?raw',
    import: 'default',
    eager: true,
})

export interface LogoVariant {
    name: string
    file: string
    use: string
    // The preview's background, whatever the site's theme: each file is made for one.
    background: string
}

export const logoVariants: LogoVariant[] = [
    {
        name: 'Icon, dark',
        file: 'scirocco-icon-dark',
        use: 'The default: favicons, avatars, app icons, dark backgrounds.',
        background: '#26233a',
    },
    {
        name: 'Icon, dawn',
        file: 'scirocco-icon-dawn',
        use: 'On light backgrounds.',
        background: '#f2e9e1',
    },
    {
        name: 'Icon, one colour',
        file: 'scirocco-icon-mono',
        use: 'Where only one colour is possible.',
        background: '#26233a',
    },
    {
        name: 'Boat, on dark',
        file: 'scirocco-mark-on-dark',
        use: 'Without the tile, on photos and dark backgrounds.',
        background: '#191724',
    },
    {
        name: 'Boat, on light',
        file: 'scirocco-mark-on-light',
        use: 'Without the tile, on photos and light backgrounds.',
        background: '#faf4ed',
    },
]

// The longer side of each PNG, in pixels.
export const logoSizes = [16, 32, 48, 64, 128, 256, 512, 1024]

export interface Wallpaper {
    name: string
    file: string
}

export interface WallpaperSet {
    codename: string
    series: string
    description: string
    wallpapers: Wallpaper[]
}

export const wallpaperSets: WallpaperSet[] = [
    {
        codename: 'Torre Pali',
        series: 'Scirocco 13',
        description:
            'The coastal watchtower that stands in the sea on the Ionian coast of Salento, with the boat of the logo far out: at sunset for the dark theme, at sunrise for the light one.',
        wallpapers: [
            { name: 'Sunset, dark', file: 'scirocco-torre-pali-dark' },
            { name: 'Sunrise, light', file: 'scirocco-torre-pali-dawn' },
        ],
    },
]

export const wallpaperSizes = [
    { width: 3840, height: 2160 },
    { width: 2560, height: 1440 },
    { width: 1920, height: 1080 },
]

export function logoPath(file: string, size?: number) {
    if (size === undefined) {
        return `/design/logo/${file}.svg`
    }

    return `/design/logo/${file}-${size}.png`
}

export function wallpaperPath(file: string, size?: { width: number; height: number }) {
    if (size === undefined) {
        return `/design/wallpapers/${file}.svg`
    }

    return `/design/wallpapers/${file}-${size.width}x${size.height}.png`
}

function readSource(sources: Record<string, string>, folder: string, file: string) {
    const source = sources[`/design/${folder}/${file}.svg`]

    if (source === undefined) {
        throw new Error(`design/${folder}/${file}.svg is missing`)
    }

    return source
}

export function logoSvg(file: string) {
    return readSource(logoSources, 'logo', file)
}

export function wallpaperSvg(file: string) {
    return readSource(wallpaperSources, 'wallpapers', file)
}

// The PNG's longer side is `size`. SVG is drawn at 72 dpi by default: a higher density draws it at that size
// instead of enlarging a small bitmap.
export async function renderPng(svg: string, size: number) {
    const input = Buffer.from(svg)
    const { width = size, height = size } = await sharp(input).metadata()
    const density = Math.ceil((72 * size) / Math.max(width, height))

    const png = await sharp(input, { density })
        .resize({ width: size, height: size, fit: 'inside' })
        .png({ compressionLevel: 9 })
        .toBuffer()

    return new Uint8Array(png)
}
