import type { APIRoute, GetStaticPaths } from 'astro'
import { markdownPages } from '#lib/markdown-pages'
import { fillPackageVersion } from '#lib/release'

type Props = (typeof markdownPages)[number]

export const getStaticPaths = (() => {
    return markdownPages.map((page) => {
        return { params: { page: page.path.slice(1, -'.md'.length) }, props: page }
    })
}) satisfies GetStaticPaths

export const GET: APIRoute<Props> = ({ props }) => {
    const { title, description, content } = props
    const blocks = [`# ${title}`, `> ${description}`, fillPackageVersion(content).trim()]

    return new Response(`${blocks.join('\n\n')}\n`, {
        headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
    })
}
