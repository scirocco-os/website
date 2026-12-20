import { defineConfig } from 'oxfmt'

export default defineConfig({
    printWidth: 120,
    tabWidth: 4,
    singleQuote: true,
    semi: false,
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
    // Design files are kept as delivered.
    ignorePatterns: ['src/assets/design/**/*.svg', 'src/assets/design/*.html', 'pnpm-lock.yaml'],
})
