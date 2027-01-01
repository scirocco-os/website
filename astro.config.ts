import sitemap from '@astrojs/sitemap'
import site from '@jaamd/site'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, fontProviders } from 'astro/config'

export default defineConfig({
    site: 'https://sciroccoos.org',
    redirects: {
        // Scirocco Help opened it up to 13.0 RC 1.
        '/help': '/guide/',
        // Search engines and shared links may still open it.
        '/faq': '/guide/#before-you-start',
    },
    integrations: [
        sitemap(),
        site({
            title: 'Scirocco',
            description: 'News about Scirocco: releases, changes and plans.',
            theme: { light: 'rose-pine-dawn', dark: 'rose-pine' },
            ogImage: '/og-image.png',
            ogImageRenderer: './src/og-image.ts',
            authors: {
                kasui92: { name: 'Kasui92', url: 'https://lucapattocchio.dev' },
            },
            blog: {
                author: 'kasui92',
                dir: './news',
                routeBase: '/news',
                // The pages are in src/pages/news/, in the site's own layout.
                pages: false,
                editLink: false,
            },
        }),
    ],
    fonts: [
        {
            provider: fontProviders.fontsource(),
            name: 'Outfit',
            cssVariable: '--font-outfit',
            weights: ['400 600'],
            styles: ['normal'],
            subsets: ['latin'],
            fallbacks: ['system-ui', 'sans-serif'],
        },
    ],
    vite: {
        plugins: [tailwindcss()],
    },
})
