import type { APIRoute, GetStaticPaths, MarkdownInstance } from 'astro'
import { fillPackageVersion } from '#lib/release'

interface Frontmatter {
    title: string
    description: string
}

const pages = import.meta.glob<MarkdownInstance<Frontmatter>>('./**/*.md', { eager: true })

export const getStaticPaths = (() => {
    return Object.entries(pages).map(([path, page]) => {
        const name = path.slice('./'.length, -'.md'.length)

        return { params: { page: name }, props: { page } }
    })
}) satisfies GetStaticPaths

export const GET: APIRoute<{ page: MarkdownInstance<Frontmatter> }> = ({ props }) => {
    const { frontmatter, rawContent } = props.page
    const content = fillPackageVersion(rawContent()).trim()
    const blocks = [`# ${frontmatter.title}`, `> ${frontmatter.description}`, content]

    return new Response(`${blocks.join('\n\n')}\n`, {
        headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
    })
}
