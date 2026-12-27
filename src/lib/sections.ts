import type { MarkdownHeading } from 'astro'

interface Section {
    heading: string
    body: string
    // The h3 headings inside the section.
    topics: MarkdownHeading[]
}

const sectionStart = /(?=<h2[\s>])/
const headingEnd = /(?<=<\/h2>)/
// The last horizontal rule, when no section follows it.
const outroRule = /<hr[^>]*>(?![\s\S]*<(?:h2|hr)[\s>])/

function groupTopics(headings: MarkdownHeading[]) {
    const groups: MarkdownHeading[][] = []

    for (const heading of headings) {
        if (heading.depth === 2) {
            groups.push([])
        } else if (heading.depth === 3) {
            groups.at(-1)?.push(heading)
        }
    }

    return groups
}

// Splits the HTML of a Markdown page at its h2 headings.
export function splitSections(html: string, headings: MarkdownHeading[]) {
    const [content = '', outro = ''] = html.split(outroRule)
    // The line break keeps the intro first, also when the page opens with a section.
    const [intro = '', ...parts] = `\n${content}`.split(sectionStart)
    const topics = groupTopics(headings)

    const sections: Section[] = parts.map((part, index) => {
        const [heading = '', body = ''] = part.split(headingEnd)

        return { heading, body, topics: topics[index] ?? [] }
    })

    return { intro: intro.trim(), sections, outro: outro.trim() }
}
