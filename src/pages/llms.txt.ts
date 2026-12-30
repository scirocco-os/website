import type { APIRoute } from 'astro'
import { repositoryUrl } from '#lib/links'
import { release } from '#lib/release'

// Replaces JAAMD's root llms.txt, which lists only the news.

function absolute(path: string) {
    return new URL(path, import.meta.env.SITE).href
}

function downloadSection() {
    const lines = release.images.map((image) => {
        return `- [Scirocco ${release.version}, ${image.label}](${image.url}): ISO, ${image.platform}, ${image.size}, SHA-256 \`${image.sha256}\`.`
    })

    if (release.stage !== undefined) {
        lines.unshift(`Scirocco ${release.series} is ${release.stage.name}: ${release.stage.advice}.`)
    }

    return lines
}

export const GET: APIRoute = () => {
    const blocks = [
        '# Scirocco',
        '> Scirocco brings the Niri compositor and Dux Shell to Debian 13 stable, ready from the first boot.',
        `Scirocco is unofficial: not affiliated with the Debian Project. The source is at ${repositoryUrl}.`,
        '## Download',
        ...downloadSection(),
        '## Pages',
        [
            `- [Home](${absolute('/')}): what Scirocco is and the download.`,
            `- [User guide](${absolute('/guide.md')}): installing, adding it to an existing Debian, first steps, apps, updates, newer hardware, snapshots, removing Scirocco.`,
            `- [FAQ](${absolute('/faq.md')}): short answers for those who are choosing Scirocco.`,
            `- [About](${absolute('/about.md')}): what Scirocco is made of, what it adds and credits.`,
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
