interface Section {
    heading: string
    body: string
}

const sectionStart = /(?=<h2[\s>])/
const headingEnd = /(?<=<\/h2>)/
// The last horizontal rule, when no section follows it.
const outroRule = /<hr[^>]*>(?![\s\S]*<(?:h2|hr)[\s>])/

// Splits the HTML of a Markdown page at its h2 headings.
export function splitSections(html: string) {
    const [content = '', outro = ''] = html.split(outroRule)
    // The line break keeps the intro first, also when the page opens with a section.
    const [intro = '', ...parts] = `\n${content}`.split(sectionStart)

    const sections: Section[] = parts.map((part) => {
        const [heading = '', body = ''] = part.split(headingEnd)

        return { heading, body }
    })

    return { intro: intro.trim(), sections, outro: outro.trim() }
}
