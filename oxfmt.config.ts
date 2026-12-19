import { defineConfig } from 'oxfmt'

export default defineConfig({
    printWidth: 120,
    tabWidth: 4,
    singleQuote: true,
    semi: false,
    // The stylesheet tells the sorter which classes are ours (colours, variants).
    sortTailwindcss: {
        stylesheet: './src/assets/styles/global.css',
    },
    sortImports: {
        groups: ['type', 'builtin', 'external', 'internal', ['parent', 'sibling', 'index'], 'side_effect', 'unknown'],
        newlinesBetween: false,
        order: 'asc',
        sortSideEffects: false,
    },
    astro: {},
    // Design handoff files are kept as delivered; the lockfile belongs to pnpm.
    ignorePatterns: ['design/**', 'pnpm-lock.yaml'],
})
