export type CaseType = 'sentence' | 'title' | 'camel' | 'lower' | 'upper' | 'capitalize'
export type AffixPosition = 'prefix' | 'suffix'

export interface SeoTermStat {
    term: string
    count: number
    density: number
    status: 'normal' | 'ideal' | 'high'
}

export const FORMAT_OPTIONS = [
    { value: '-', key: 'hyphen' },
    { value: '.', key: 'dot' },
    { value: '. ', key: 'dotSpace' },
    { value: ' ', key: 'space' },
    { value: ',', key: 'comma' },
    { value: ', ', key: 'commaSpace' },
    { value: '_', key: 'underscore' },
    { value: '_ ', key: 'underscoreSpace' },
    { value: '/', key: 'slash' },
    { value: ' / ', key: 'slashSpaced' }
] as const

const SMALL_WORDS = new Set([
    'a', 'o', 'as', 'os', 'de', 'do', 'da', 'dos', 'das', 'em', 'no', 'na',
    'com', 'por', 'para', 'sem', 'e', 'ou', 'mas', 'que', 'if', 'for', 'and',
    'but', 'or', 'to', 'at', 'by'
])

const STOPWORDS = new Set([
    ...SMALL_WORDS,
    'um', 'uma', 'uns', 'umas', 'é', 'são', 'ser', 'foi', 'está', 'este',
    'isto', 'isso', 'aquilo', 'esta', 'about', 'above', 'after', 'again',
    'where', 'what'
])

const escapeRegex = (str: string) => str.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')

export function removeCharactersText(text: string, charsToRemove: string): string {
    if (!text || !charsToRemove) return text

    const removeSpaces = charsToRemove.includes(' ')
    const otherChars = charsToRemove.replace(/ /g, '').split('').map(escapeRegex).join('')
    const parts = [removeSpaces ? '\\s' : '', otherChars ? `[${otherChars}]` : ''].filter(Boolean)

    return parts.length ? text.replace(new RegExp(parts.join('|'), 'gi'), '') : text
}

export function joinTextWithSeparator(text: string, separator: string): string {
    if (!text.trim()) return text
    return text
        .replace(/[.,_\-\/|]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .replaceAll(' ', separator)
}

export function transformCase(text: string, type: CaseType): string {
    if (!text.trim()) return text

    switch (type) {
        case 'lower':
            return text.toLowerCase()
        case 'upper':
            return text.toUpperCase()
        case 'capitalize':
            return text
                .toLowerCase()
                .split(' ')
                .map(w => (w ? w.charAt(0).toUpperCase() + w.slice(1) : ''))
                .join(' ')
        case 'sentence':
            return text
                .toLowerCase()
                .replace(/(^|\.\s*|!\s*|\?\s*)([a-z\u00C0-\u00FF])/g, (_, sep, char) => sep + char.toUpperCase())
        case 'title': {
            const words = text.toLowerCase().split(/\s+/)
            return words
                .map((word, index) => {
                    if (!word) return word
                    const clean = word.replace(/^[^\w\s\u00C0-\u00FF]+|[^\w\s\u00C0-\u00FF]+$/g, '')
                    return index === 0 || index === words.length - 1 || !SMALL_WORDS.has(clean)
                        ? word.charAt(0).toUpperCase() + word.slice(1)
                        : word
                })
                .join(' ')
        }
        case 'camel': {
            const camel = text.replace(/[^a-zA-Z0-9\u00C0-\u00FF]+(.)/g, (_, chr) => chr.toUpperCase())
            return camel.charAt(0).toLowerCase() + camel.slice(1)
        }
    }
}

export function applyLineAffix(text: string, affix: string, position: AffixPosition): string {
    return text
        .split('\n')
        .map(line => {
            if (!line.trim()) return line
            if (position === 'prefix' && !line.startsWith(affix)) return affix + line
            if (position === 'suffix' && !line.endsWith(affix)) return line + affix
            return line
        })
        .join('\n')
}

export function applyWordAffix(text: string, affix: string, position: AffixPosition): string {
    return text.replace(/(\S+)/g, word => (position === 'prefix' ? affix + word : word + affix))
}

export function formatLinesAsList(text: string, mode: 'number' | 'remove'): string {
    let counter = 1
    return text
        .split('\n')
        .map(line => {
            if (!line.trim()) return line
            const clean = line.trim().replace(/^(\s*(\d+\.|\d+\-|\d+\)|\*|\-|\•)\s*)/, '')
            return mode === 'remove' ? clean : `${counter++}. ${clean}`
        })
        .join('\n')
}

export const INSTANT_TRANSFORMS: Record<string, (text: string) => string> = {
    removeAccents: text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ç/gi, 'c'),
    removeEmptyLines: text => text.replace(/^\s*[\r\n]/gm, ''),
    removeCssComments: text => text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*[\r\n]/gm, ''),
    normalizeSpaces: text =>
        text.trim()
            ? text.normalize('NFC').replace(/[\u0000-\u001F\u007F-\u009F\u200B]/g, '').replace(/\s+/g, ' ').trim()
            : text,
    sortLines: text =>
        text.split('\n').sort((a, b) => a.localeCompare(b, 'pt-BR', { sensitivity: 'base' })).join('\n')
}

export function calculateSeoStats(text: string): SeoTermStat[] {
    const words = (text.toLowerCase().match(/[a-zçáàãâéèêíìóòõôúùû]{2,}/g) || []).filter(
        w => !STOPWORDS.has(w)
    )
    const total = words.length
    if (!total) return []

    const freq: Record<string, number> = {}
    for (let n = 1; n <= 3; n++) {
        for (let i = 0; i <= words.length - n; i++) {
            const gram = words.slice(i, i + n).join(' ')
            freq[gram] = (freq[gram] || 0) + 1
        }
    }

    return Object.entries(freq)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 15)
        .map(([term, count]) => {
            const density = Number(((count / total) * 100).toFixed(2))
            const status = density > 3 ? 'high' : density >= 1 ? 'ideal' : 'normal'
            return { term, count, density, status }
        })
}