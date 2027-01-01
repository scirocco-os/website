export interface Topic {
    title: string
    sentences: string[]
}

interface Excerpt {
    before: string
    match: string
    after: string
}

// The patterns that find each word, as a whole word and at the start of one.
export type Query = {
    whole: RegExp
    start: RegExp
}[]

const letter = '[\\p{L}\\p{N}]'
// How much of a sentence to keep before the word found.
const excerptLead = 30

export function readQuery(text: string): Query {
    const words = text.replaceAll('-', '').match(new RegExp(`${letter}+`, 'gu')) ?? []

    return words.map((word) => {
        // "wifi" finds "Wi-Fi" too.
        const pattern = `(?<!${letter})${[...word].join('-?')}`

        return {
            whole: new RegExp(`${pattern}(?!${letter})`, 'iu'),
            start: new RegExp(`${pattern}(${letter}|-)*`, 'iu'),
        }
    })
}

// How well the text answers each word of the query. A whole word counts a little more than the start of one.
function scoreText(text: string, query: Query): number[] {
    return query.map(({ whole, start }) => {
        if (whole.test(text)) {
            return 1.1
        }

        return start.test(text) ? 1 : 0
    })
}

function hasAll(text: string, query: Query) {
    return !scoreText(text, query).includes(0)
}

// 0 is not found: a topic needs every word of the query.
function scoreTopic({ title, sentences }: Topic, query: Query) {
    if (hasAll(title, query)) {
        return 2
    }

    return Math.min(...scoreText([title, ...sentences].join('\n'), query))
}

function scoreSentence(sentence: string, query: Query) {
    return scoreText(sentence, query).reduce((total, score) => {
        return total + score
    }, 0)
}

// Best first.
export function findTopics<FoundTopic extends Topic>(topics: FoundTopic[], query: Query) {
    const found = topics.filter((topic) => {
        return scoreTopic(topic, query) > 0
    })

    return found.toSorted((first, second) => {
        return scoreTopic(second, query) - scoreTopic(first, query)
    })
}

// The sentence that explains why a topic was found, unless its title does.
export function findExcerpt({ title, sentences }: Topic, query: Query): Excerpt | undefined {
    if (hasAll(title, query)) {
        return undefined
    }

    const [sentence = ''] = sentences.toSorted((first, second) => {
        return scoreSentence(second, query) - scoreSentence(first, query)
    })

    const wholeWords = query.map(({ whole }) => {
        return whole.exec(sentence)
    })
    const starts = query.map(({ start }) => {
        return start.exec(sentence)
    })
    const found = [...wholeWords, ...starts].find(Boolean)

    if (!found) {
        return undefined
    }

    const [match] = found

    return {
        before: shortenLead(sentence.slice(0, found.index)),
        match,
        after: sentence.slice(found.index + match.length),
    }
}

function shortenLead(text: string) {
    if (text.length <= excerptLead) {
        return text
    }

    const end = text.slice(-excerptLead)

    return `… ${end.slice(end.indexOf(' ') + 1)}`
}
