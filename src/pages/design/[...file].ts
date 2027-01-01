import type { APIRoute, GetStaticPaths } from 'astro'
import sharp from 'sharp'
import { logoSizes, wallpaperSizes } from '#lib/design'

interface Props {
    svg: string
    // Of the PNG: without it, the drawing is served as it is.
    size?: { width: number; height: number }
}

const assets = '/src/assets/design/'
const drawings = import.meta.glob<string>('/src/assets/design/{logo,wallpapers}/*.svg', {
    query: '?raw',
    import: 'default',
    eager: true,
})

// Each drawing as it is, and as a PNG in every size.
export const getStaticPaths = (() => {
    return Object.entries(drawings).flatMap(([path, svg]) => {
        const name = path.slice(assets.length, -'.svg'.length)
        const sizes = name.startsWith('logo/') ? logoSizes : wallpaperSizes

        const pngs = sizes.map((size) => {
            const [width = 0, height = width] = size.split('x').map(Number)

            return { params: { file: `${name}-${size}.png` }, props: { svg, size: { width, height } } }
        })

        return [{ params: { file: `${name}.svg` }, props: { svg } }, ...pngs]
    })
}) satisfies GetStaticPaths

export const GET: APIRoute<Props> = async ({ props }) => {
    const { svg, size } = props

    if (size === undefined) {
        return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } })
    }

    const png = await sharp(Buffer.from(svg))
        .resize({ ...size, fit: 'inside' })
        .png({ compressionLevel: 9 })
        .toBuffer()

    return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } })
}
