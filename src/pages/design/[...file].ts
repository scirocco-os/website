import type { APIRoute, GetStaticPaths } from 'astro'
import sharp from 'sharp'

// Every logo and wallpaper in src/assets/design, as its SVG and as PNGs: /design/logo/<name>-<size>.png, the longer
// side in pixels, and /design/wallpapers/<name>-<width>x<height>.png. The design page links the same sizes.
export const logoSizes = ['16', '32', '48', '64', '128', '256', '512', '1024']
export const wallpaperSizes = ['3840x2160', '2560x1440', '1920x1080']

const logos = import.meta.glob<string>('/src/assets/design/logo/*.svg', {
    query: '?raw',
    import: 'default',
    eager: true,
})
const wallpapers = import.meta.glob<string>('/src/assets/design/wallpapers/*.svg', {
    query: '?raw',
    import: 'default',
    eager: true,
})

interface Props {
    svg: string
    // The PNG's box: the SVG is drawn as large as it fits. None for the SVG itself.
    width?: number
    height?: number
}

function filePaths(folder: string, sources: Record<string, string>, sizes: string[]) {
    return Object.entries(sources).flatMap(([path, svg]) => {
        const name = path.slice(path.lastIndexOf('/') + 1, -'.svg'.length)

        const pngs = sizes.map((size) => {
            const [width = 0, height = width] = size.split('x').map(Number)
            return { params: { file: `${folder}/${name}-${size}.png` }, props: { svg, width, height } }
        })

        return [{ params: { file: `${folder}/${name}.svg` }, props: { svg } }, ...pngs]
    })
}

export const getStaticPaths = (() => {
    return [...filePaths('logo', logos, logoSizes), ...filePaths('wallpapers', wallpapers, wallpaperSizes)]
}) satisfies GetStaticPaths

export const GET: APIRoute<Props> = async ({ props }) => {
    const { svg, width, height } = props

    if (width === undefined || height === undefined) {
        return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } })
    }

    // SVG is drawn at 72 dpi: a higher density draws it at the PNG's size instead of enlarging a small bitmap.
    const input = Buffer.from(svg)
    const metadata = await sharp(input).metadata()
    const scale = Math.max(width / (metadata.width ?? width), height / (metadata.height ?? height))
    const density = Math.ceil(72 * scale)

    const png = await sharp(input, { density })
        .resize({ width, height, fit: 'inside' })
        .png({ compressionLevel: 9 })
        .toBuffer()

    return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } })
}
