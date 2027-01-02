const dayFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })

/** In UTC, like the frontmatter's days. */
export function formatDay(date: Date): string {
    return dayFormat.format(date)
}
