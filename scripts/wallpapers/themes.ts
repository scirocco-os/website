export type ThemeName = 'dark' | 'dawn'

// The colours every wallpaper shares. Each one keeps its own next to its drawing.
export interface Theme {
    name: ThemeName
    background: string
    shadow: {
        color: string
        opacity: number
    }
    boat: {
        mast: string
        sail: string
        hull: string
    }
}

export const themes: Theme[] = [
    {
        name: 'dark',
        background: '#191724',
        shadow: { color: '#000000', opacity: 0.3 },
        boat: { mast: '#ebbcba', sail: '#f6c177', hull: '#eb6f92' },
    },
    {
        name: 'dawn',
        background: '#faf4ed',
        shadow: { color: '#575279', opacity: 0.14 },
        boat: { mast: '#d7827e', sail: '#ea9d34', hull: '#b4637a' },
    },
]

function hexChannels(color: string) {
    return [1, 3, 5].map((index) => {
        return Number.parseInt(color.slice(index, index + 2), 16)
    })
}

// An amount of 0 gives the first colour, 1 the second.
export function mix(colorA: string, colorB: string, amount: number) {
    const channelsB = hexChannels(colorB)

    const mixed = hexChannels(colorA).map((a, index) => {
        const b = channelsB[index] ?? a

        return Math.round(a + (b - a) * amount)
    })

    const hex = mixed.map((channel) => {
        return channel.toString(16).padStart(2, '0')
    })

    return `#${hex.join('')}`
}
