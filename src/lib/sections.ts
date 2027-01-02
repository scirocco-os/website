interface Section {
    heading: string
    body: string
}

const sectionStart = /(?=<h2[\s>])/
const headingEnd = /(?<=<\/h2>)/

export function splitSections(html: string) {
    // The line break keeps the intro first, even when it is empty.
    const [intro = '', ...parts] = `\n${html}`.split(sectionStart)

    const sections: Section[] = parts.map((part) => {
        const [heading = '', body = ''] = part.split(headingEnd)

        return { heading, body }
    })

    return { intro: intro.trim(), sections }
}
