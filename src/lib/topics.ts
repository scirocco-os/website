import type { MarkdownHeading } from 'astro'

export interface TopicGroup {
    title: MarkdownHeading
    topics: MarkdownHeading[]
}

// The h3 headings of a page, under their h2.
export function groupTopics(headings: MarkdownHeading[]) {
    const groups: TopicGroup[] = []

    for (const heading of headings) {
        if (heading.depth === 2) {
            groups.push({ title: heading, topics: [] })
        } else if (heading.depth === 3) {
            groups.at(-1)?.topics.push(heading)
        }
    }

    return groups
}
