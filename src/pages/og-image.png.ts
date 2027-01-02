import type { APIRoute } from 'astro'
import { drawSocialCard } from '#lib/social-card'

export const GET: APIRoute = async () => {
    const png = await drawSocialCard('A modern desktop on solid ground.')

    return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } })
}
