import type { APIRoute } from 'astro'
import { release } from '#release'

// Our own llms.txt replaces the one JAAB writes at the root, which lists only the news: JAAB keeps /news/llms.txt.

function absolute(path: string) {
    return new URL(path, import.meta.env.SITE).href
}

function downloadSection() {
    if (!release.available) {
        return [`Scirocco ${release.version} is coming soon.`]
    }

    const checksum = release.sha256 === undefined ? '' : `, SHA-256 \`${release.sha256}\``
    const lines = [
        `- [Scirocco ${release.version}](${release.downloadUrl}): ISO for 64-bit PCs, ${release.isoSize}${checksum}.`,
    ]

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
