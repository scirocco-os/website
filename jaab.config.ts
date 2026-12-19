import { defineJaabConfig } from '@jaamd/jaab'

// Shared with astro.config.ts, which needs it as a plain string.
export const SITE = 'https://sciroccoos.org'

// The news pages: Markdown files in news/, served below /news and drawn by the site's own layout.
export default defineJaabConfig({
    site: SITE,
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
