import type { APIRoute } from 'astro'
import { release } from '#release'

// Replaces JAAB's root llms.txt, which lists only the news.

function absolute(path: string) {
    return new URL(path, import.meta.env.SITE).href
}

function downloadSection() {
    const lines = release.images.map((image) => {
        return `- [Scirocco ${release.version}, ${image.label}](${image.url}): ISO, ${image.platform}, ${image.size}, SHA-256 \`${image.sha256}\`.`
    })

    if (release.stage !== undefined) {
        lines.unshift(
            `Scirocco ${release.series} is in ${release.stage.toLowerCase()}: for testing, not yet for everyday use.`,
        )
    }

    return lines
}

export const GET: APIRoute = () => {
    const blocks = [
        '# Scirocco',
        '> Scirocco is Debian 13 stable with the Niri compositor and Dux Shell, ready from the first boot.',
        'Scirocco is unofficial: not affiliated with the Debian Project. The source is at https://github.com/scirocco-os/scirocco.',
        '## Download',
        ...downloadSection(),
        '## Pages',
        [
            `- [Home](${absolute('/')}): what Scirocco is, the download and the answers to common questions.`,
            `- [Help](${absolute('/help.md')}): first steps, adding software, updates and where to ask.`,
            `- [What Scirocco changes](${absolute('/what-scirocco-changes.md')}): what it adds to Debian, Niri and Dux Shell, and how to remove it.`,
            `- [Manifesto](${absolute('/manifesto.md')}): why Scirocco exists and the ideas behind it.`,
            `- [Design](${absolute('/design/')}): the logo and the wallpapers to download, as SVG and PNG.`,
            `- [Design guidelines](${absolute('/design/guidelines.md')}): how Scirocco looks: logo, colours, type, wallpapers.`,
        ].join('\n'),
        '## News',
        `- [News](${absolute('/news/llms.txt')}): releases, changes and plans, one post at a time.`,
        '## Optional',
        `- [Every news post](${absolute('/news/llms-full.txt')}): the full text of all the news.`,
    ]

    return new Response(`${blocks.join('\n\n')}\n`, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
}
