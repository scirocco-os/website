import sitemap from '@astrojs/sitemap'
import jaab from '@jaamd/jaab'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, fontProviders } from 'astro/config'
import jaabConfig from './jaab.config.ts'

// https://astro.build/config
export default defineConfig({
    site: jaabConfig.site,
    integrations: [sitemap(), ...jaab(jaabConfig)],
    // Downloaded at build time and served from the site, with a metric-matched fallback.
    // The variable font covers the three weights in use (400, 500, 600) with one file.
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
