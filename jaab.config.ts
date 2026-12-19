import { defineJaabConfig } from '@jaamd/jaab'

// The news pages: Markdown files in news/, served below /news and drawn by the site's own layout.
export default defineJaabConfig({
    site: 'https://sciroccoos.org',
    title: 'Scirocco',
    description: 'News about Scirocco: releases, changes and plans.',
    lang: 'en',
    theme: { light: 'rose-pine-dawn', dark: 'rose-pine' },
    ogImage: '/og-image.png',
    blogDir: './news',
    routeBase: '/news',
    layout: './src/layouts/News.astro',
    editLink: false,
})
