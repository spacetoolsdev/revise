export interface ReviseToolItem {
    id: string
    labelKey: string
    icon: string
    type: 'popover' | 'action'
    widthClass?: string
    alignClass?: string
    props?: Record<string, unknown>
}

export const REVISE_TOOLS: ReviseToolItem[] = [
    { id: 'replace', labelKey: 'replace', icon: 'tabler:replace', type: 'popover', widthClass: 'w-60' },
    { id: 'removeChars', labelKey: 'removeChars', icon: 'tabler:backspace', type: 'popover', widthClass: 'w-60' },
    { id: 'joinFormat', labelKey: 'joinFormat', icon: 'tabler:layers-intersect', type: 'popover', widthClass: 'w-60' },
    { id: 'case', labelKey: 'case', icon: 'tabler:letter-case', type: 'popover', widthClass: 'w-52' },
    { id: 'affix', labelKey: 'affix', icon: 'tabler:playlist-add', type: 'popover', widthClass: 'w-60', props: { scope: 'line' } },
    { id: 'wordAffix', labelKey: 'wordAffix', icon: 'tabler:hash', type: 'popover', widthClass: 'w-60', props: { scope: 'word' } },
    { id: 'removeAccents', labelKey: 'removeAccents', icon: 'tabler:clear-formatting', type: 'action' },
    { id: 'removeEmptyLines', labelKey: 'removeEmptyLines', icon: 'tabler:spacing-vertical', type: 'action' },
    { id: 'normalizeSpaces', labelKey: 'normalizeSpaces', icon: 'tabler:space', type: 'action' },
    { id: 'removeCssComments', labelKey: 'removeCssComments', icon: 'tabler:code-off', type: 'action' },
    { id: 'sortLines', labelKey: 'sortLines', icon: 'tabler:sort-ascending-letters', type: 'action' },
    { id: 'splitLines', labelKey: 'splitLines', icon: 'tabler:list', type: 'popover', widthClass: 'w-80' },
    { id: 'listFormat', labelKey: 'listFormat', icon: 'tabler:list-numbers', type: 'popover', widthClass: 'w-56' },
    { id: 'seo', labelKey: 'seo', icon: 'tabler:chart-bar', type: 'popover', widthClass: 'w-72' },
    { id: 'undo', labelKey: 'undo', icon: 'tabler:arrow-back-up', type: 'action' },
    { id: 'download', labelKey: 'download', icon: 'tabler:arrow-autofit-down', type: 'popover', widthClass: 'w-60', alignClass: 'right-0' },
    { id: 'clearAll', labelKey: 'clearAll', icon: 'tabler:trash-x', type: 'action' }
]