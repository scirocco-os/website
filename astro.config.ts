import sitemap from '@astrojs/sitemap'
import jaab from '@jaamd/jaab'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, fontProviders } from 'astro/config'
import jaabConfig, { SITE } from './jaab.config.ts'

export default defineConfig({
    site: SITE,
    // Scirocco Help opened it up to 13.0 RC 1.
    redirects: { '/help': '/guide/' },
    integrations: [sitemap(), ...jaab(jaabConfig)],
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
