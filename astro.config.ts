import sitemap from '@astrojs/sitemap'
import jaab from '@jaamd/jaab'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'
import jaabConfig from './jaab.config.ts'

// https://astro.build/config
export default defineConfig({
    site: jaabConfig.site,
    integrations: [sitemap(), ...jaab(jaabConfig)],
    vite: {
        plugins: [tailwindcss()],
    },
})
