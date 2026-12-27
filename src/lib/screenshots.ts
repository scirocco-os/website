import sharp from 'sharp'
import desktopDark from '#assets/screenshots/scirocco-desktop-dark.png'
import desktopDawn from '#assets/screenshots/scirocco-desktop-dawn.png'

export const SCREENSHOT_WIDTHS = [640, 1120, 1680, 2240]

// The home page preloads this one: both places must ask for the same files.
export const DESKTOP_SCREENSHOT = {
    dark: desktopDark,
    dawn: desktopDawn,
    sizes: '(min-width: 1120px) 1072px, calc(100vw - 3rem)',
}

export async function tinyPreview(fileName: string) {
    const preview = await sharp(`src/assets/screenshots/${fileName}`)
        .resize({ width: 32 })
        .webp({ lossless: true })
        .toBuffer()

    return `data:image/webp;base64,${preview.toString('base64')}`
}
