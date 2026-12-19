import { defineJaabConfig } from '@jaamd/jaab'

export const SITE = 'https://sciroccoos.org'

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
