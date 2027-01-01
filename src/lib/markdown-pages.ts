import type { MarkdownInstance } from 'astro'

interface Frontmatter {
    title: string
    description: string
}

const files = import.meta.glob<MarkdownInstance<Frontmatter>>('/src/pages/**/*.md', { eager: true })

// Each is also served as Markdown, at its own address plus .md.
export const markdownPages = Object.values(files).map((file) => {
    return {
        ...file.frontmatter,
        path: `${file.url}.md`,
        content: file.rawContent(),
    }
})
