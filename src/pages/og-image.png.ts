import type { APIRoute } from 'astro'
import { drawSocialCard } from '#lib/social-card'

// The card of every page without one of its own: see layouts/Base.astro.
export const GET: APIRoute = async () => {
    const png = await drawSocialCard('A modern desktop on solid ground.')

    return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } })
}
