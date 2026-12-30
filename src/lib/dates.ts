const dayFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })

/** In UTC, as the frontmatter's days are: the date never shifts by a day. */
export function formatDay(date: Date): string {
    return dayFormat.format(date)
}
