import type { ImageMetadata } from 'astro'
import sharp from 'sharp'

export type ScreenshotTheme = 'dark' | 'dawn'

export const screenshotWidths = [640, 1120, 1680, 2240]
export const fullWidthSizes = '(min-width: 1120px) 1072px, calc(100vw - 3rem)'

const screenshots = import.meta.glob<ImageMetadata>('/src/assets/screenshots/*.png', {
    import: 'default',
    eager: true,
})

function screenshotPath(name: string, theme: ScreenshotTheme) {
    return `/src/assets/screenshots/scirocco-${name}-${theme}.png`
}

export function findScreenshot(name: string, theme: ScreenshotTheme) {
    const path = screenshotPath(name, theme)
    const screenshot = screenshots[path]

    if (screenshot === undefined) {
        throw new Error(`Screenshot not found: ${path}`)
    }

    return screenshot
}

export async function tinyPreview(name: string, theme: ScreenshotTheme) {
    const preview = await sharp(`.${screenshotPath(name, theme)}`)
        .resize({ width: 32 })
        .webp({ lossless: true })
        .toBuffer()

    return `data:image/webp;base64,${preview.toString('base64')}`
}
