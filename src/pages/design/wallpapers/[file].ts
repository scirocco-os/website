import type { APIRoute, GetStaticPaths } from 'astro'
import { renderPng, wallpaperSets, wallpaperSizes, wallpaperSvg } from '#design'

// Each wallpaper as its SVG and as a PNG in every size.
export const getStaticPaths = (() => {
    const wallpapers = wallpaperSets.flatMap((set) => {
        return set.wallpapers
    })

    return wallpapers.flatMap((wallpaper) => {
        const svgPath = { params: { file: `${wallpaper.file}.svg` }, props: { source: wallpaper.file, width: null } }
        const pngPaths = wallpaperSizes.map((size) => {
            return {
                params: { file: `${wallpaper.file}-${size.width}x${size.height}.png` },
                props: { source: wallpaper.file, width: size.width },
            }
        })

        return [svgPath, ...pngPaths]
    })
}) satisfies GetStaticPaths

interface Props {
    source: string
    width: number | null
}

export const GET: APIRoute<Props> = async ({ props }) => {
    const svg = wallpaperSvg(props.source)

    if (props.width === null) {
        return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } })
    }

    const png = await renderPng(svg, props.width)

    return new Response(png, { headers: { 'Content-Type': 'image/png' } })
}
