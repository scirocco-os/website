import type { APIRoute } from 'astro'
import { repositoryUrl } from '#lib/links'
import { markdownPages } from '#lib/markdown-pages'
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

function pagesSection() {
    const markdownLinks = markdownPages.map(({ title, path, description }) => {
        return `- [${title}](${absolute(path)}): ${description}`
    })

    return [
        `- [Home](${absolute('/')}): What Scirocco is and the download.`,
        ...markdownLinks,
        `- [Design](${absolute('/design/')}): The logo and the wallpapers to download, as SVG and PNG.`,
    ]
}

export const GET: APIRoute = () => {
    const blocks = [
        '# Scirocco',
        '> Scirocco brings the Niri compositor and Dux Shell to Debian 13 stable, ready from the first boot.',
        `Scirocco is unofficial: not affiliated with the Debian Project. The source is at ${repositoryUrl}.`,
        '## Download',
        ...downloadSection(),
        '## Pages',
        pagesSection().join('\n'),
        '## News',
        `- [News](${absolute('/news/llms.txt')}): Releases, changes and plans, one post at a time.`,
        '## Optional',
        `- [Every news post](${absolute('/news/llms-full.txt')}): The full text of all the news.`,
    ]

    return new Response(`${blocks.join('\n\n')}\n`, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
}
