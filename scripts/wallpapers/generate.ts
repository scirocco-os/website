// Draws the wallpapers, each in a dark and a light version. Usage: pnpm wallpapers [output directory]

import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { drawGust } from './gust.ts'
import { themes } from './themes.ts'
import { drawTorrePali } from './torre-pali.ts'
import { drawWind } from './wind.ts'

const outputDirectory = process.argv[2] ?? join(import.meta.dirname, '../../src/assets/design/wallpapers')

const wallpapers = [
    { name: 'wind', draw: drawWind },
    { name: 'gust', draw: drawGust },
    { name: 'torre-pali', draw: drawTorrePali },
]

mkdirSync(outputDirectory, { recursive: true })

for (const { name, draw } of wallpapers) {
    for (const theme of themes) {
        const path = join(outputDirectory, `scirocco-${name}-${theme.name}.svg`)

        writeFileSync(path, draw(theme))
        console.log(path)
    }
}
