import type { APIRoute, GetStaticPaths, MarkdownInstance } from 'astro'

// Every Markdown page, such as the manifesto, also as Markdown at its address plus .md, for language models.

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
    const blocks = [`# ${frontmatter.title}`, `> ${frontmatter.description}`, rawContent().trim()]

    return new Response(`${blocks.join('\n\n')}\n`, {
        headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
    })
}
