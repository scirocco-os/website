import type { APIRoute, GetStaticPaths } from 'astro'
import { logoSizes, logoSvg, logoVariants, renderPng } from '#design'

// Each logo as its SVG and as a PNG in every size.
export const getStaticPaths = (() => {
    return logoVariants.flatMap((variant) => {
        const svgPath = { params: { file: `${variant.file}.svg` }, props: { source: variant.file, size: null } }
        const pngPaths = logoSizes.map((size) => {
            return { params: { file: `${variant.file}-${size}.png` }, props: { source: variant.file, size } }
        })

        return [svgPath, ...pngPaths]
    })
}) satisfies GetStaticPaths

interface Props {
    source: string
    size: number | null
}

export const GET: APIRoute<Props> = async ({ props }) => {
    const svg = logoSvg(props.source)

    if (props.size === null) {
        return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } })
    }

    const png = await renderPng(svg, props.size)

    return new Response(png, { headers: { 'Content-Type': 'image/png' } })
}
