// Subjects stay inside x 480-3360, y 270-1890: that area survives a "cover" crop to 4:3, 16:10 and 21:9.

import type { Theme } from './themes.ts'

export type Point = [number, number]

export const width = 3840
export const height = 2160

export function svg(parts: string[]) {
    const open = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">`

    return `${[open, ...parts, '</svg>'].join('\n')}\n`
}

// Under everything else: at some sizes, the edge between two shapes lets through what is below them.
export function drawBackground(color: string) {
    return `<rect width="${width}" height="${height}" fill="${color}"/>`
}

// For the large shapes: use it with filter="url(#shadow)".
export function shadowFilter({ shadow }: Theme) {
    return `<filter id="shadow" x="-5%" y="-20%" width="110%" height="140%">
<feDropShadow dx="0" dy="-4" stdDeviation="18" flood-color="${shadow.color}" flood-opacity="${shadow.opacity}"/>
</filter>`
}

// From 0 to 1, slow at both ends.
export function ease(amount: number) {
    const clamped = Math.min(Math.max(amount, 0), 1)

    return clamped * clamped * (3 - 2 * clamped)
}

// Everything below the line, down to the bottom of the canvas.
export function areaBelow(lineY: (x: number) => number) {
    const step = 40
    const points: string[] = []

    for (let x = -step; x < width + 2 * step; x += step) {
        points.push(`${x} ${lineY(x).toFixed(1)}`)
    }

    return `M ${points.join(' L ')} L ${width + 2 * step} ${height} L ${-step} ${height} Z`
}

export function pathPoint([x, y]: Point) {
    return `${x.toFixed(1)} ${y.toFixed(1)}`
}

// Beyond the ends of the line, its first or last point.
export function pointAt(points: Point[], index: number): Point {
    const point = points.at(Math.min(Math.max(index, 0), points.length - 1))

    if (point === undefined) {
        throw new Error('No points to draw through')
    }

    return point
}

// A curve through every point, from the first one on.
export function smoothThrough(points: Point[]) {
    const curves = points.slice(1).map((end, index) => {
        const previous = pointAt(points, index - 1)
        const start = pointAt(points, index)
        const following = pointAt(points, index + 2)

        const startControl: Point = [start[0] + (end[0] - previous[0]) / 6, start[1] + (end[1] - previous[1]) / 6]
        const endControl: Point = [end[0] - (following[0] - start[0]) / 6, end[1] - (following[1] - start[1]) / 6]

        return `C ${pathPoint(startControl)} ${pathPoint(endControl)} ${pathPoint(end)}`
    })

    return curves.join(' ')
}
