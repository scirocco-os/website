interface Section {
    heading: string
    body: string
}

const sectionStart = /(?=<h2[\s>])/
const headingEnd = /(?<=<\/h2>)/

// Splits the HTML of a Markdown page at its h2 headings.
export function splitSections(html: string) {
    // The line break keeps the intro first, also when the page opens with a section.
    const [intro = '', ...parts] = `\n${html}`.split(sectionStart)

    const sections: Section[] = parts.map((part) => {
        const [heading = '', body = ''] = part.split(headingEnd)

        return { heading, body }
    })

    return { intro: intro.trim(), sections }
}
