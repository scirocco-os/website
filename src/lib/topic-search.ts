export interface SearchableTopic {
    title: string
    sentences: string[]
}

export interface Excerpt {
    before: string
    match: string
    after: string
}

type WordTest = (word: string, queryWord: string) => boolean

const wordPattern = /[\p{L}\p{N}-]+/gu
// How much of a sentence to keep before the word found.
const excerptLead = 30

function joinHyphens(word: string) {
    return word.replaceAll('-', '')
}

// "Wi-Fi" gives wi, fi and wifi.
function wordForms(word: string) {
    const lowercase = word.toLowerCase()

    return [...lowercase.split('-'), joinHyphens(lowercase)]
}

function isSame(word: string, queryWord: string) {
    return wordForms(word).includes(queryWord)
}

function isStart(word: string, queryWord: string) {
    return wordForms(word).some((form) => {
        return form.startsWith(queryWord)
    })
}

function countFound(text: string, queryWords: string[], test: WordTest) {
    const words = text.match(wordPattern) ?? []

    const found = queryWords.filter((queryWord) => {
        return words.some((word) => {
            return test(word, queryWord)
        })
    })

    return found.length
}

function hasAll(text: string, queryWords: string[], test: WordTest) {
    return countFound(text, queryWords, test) === queryWords.length
}

// Lower is better, undefined is not found.
function rankTopic(topic: SearchableTopic, queryWords: string[]) {
    if (hasAll(topic.title, queryWords, isStart)) {
        return 0
    }

    const text = [topic.title, ...topic.sentences].join('\n')

    if (hasAll(text, queryWords, isSame)) {
        return 1
    }

    return hasAll(text, queryWords, isStart) ? 2 : undefined
}

export function splitQuery(query: string) {
    const words = query.toLowerCase().match(wordPattern) ?? []

    return words.map(joinHyphens).filter(Boolean)
}

// The topics with every word of the query, best first.
export function findTopics<Topic extends SearchableTopic>(topics: Topic[], queryWords: string[]) {
    const ranked = topics.flatMap((topic) => {
        const rank = rankTopic(topic, queryWords)

        return rank === undefined ? [] : [{ topic, rank }]
    })

    ranked.sort((first, second) => {
        return first.rank - second.rank
    })

    return ranked.map(({ topic }) => {
        return topic
    })
}

// The sentence that explains why a topic was found, unless its title does.
export function findExcerpt(topic: SearchableTopic, queryWords: string[]): Excerpt | undefined {
    if (hasAll(topic.title, queryWords, isStart)) {
        return undefined
    }

    let bestSentence = ''
    let bestScore = 0

    for (const sentence of topic.sentences) {
        const score =
            countFound(sentence, queryWords, isStart) +
            countFound(sentence, queryWords, isSame) / (queryWords.length + 1)

        if (score > bestScore) {
            bestSentence = sentence
            bestScore = score
        }
    }

    const words = [...bestSentence.matchAll(wordPattern)]

    const found = [isSame, isStart].flatMap((test) => {
        return words.filter(([word]) => {
            return queryWords.some((queryWord) => {
                return test(word, queryWord)
            })
        })
    })[0]

    if (!found) {
        return undefined
    }

    const [match] = found
    const before = bestSentence.slice(0, found.index)
    const after = bestSentence.slice(found.index + match.length)

    return { before: shortenLead(before), match, after }
}

function shortenLead(text: string) {
    if (text.length <= excerptLead) {
        return text
    }

    const end = text.slice(-excerptLead)

    return `… ${end.slice(end.indexOf(' ') + 1)}`
}
