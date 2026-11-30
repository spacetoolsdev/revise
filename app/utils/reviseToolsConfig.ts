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
    { id: 'replace', labelKey: 'replace', icon: 'material-symbols-light:find-replace-rounded', type: 'popover', widthClass: 'w-60' },
    { id: 'removeChars', labelKey: 'removeChars', icon: 'material-symbols-light:backspace-outline-rounded', type: 'popover', widthClass: 'w-60' },
    { id: 'joinFormat', labelKey: 'joinFormat', icon: 'material-symbols-light:join-inner-rounded', type: 'popover', widthClass: 'w-60' },
    { id: 'case', labelKey: 'case', icon: 'material-symbols-light:match-case-rounded', type: 'popover', widthClass: 'w-52' },
    { id: 'affix', labelKey: 'affix', icon: 'material-symbols-light:post-add-rounded', type: 'popover', widthClass: 'w-60', props: { scope: 'line' } },
    { id: 'wordAffix', labelKey: 'wordAffix', icon: 'material-symbols-light:tag-rounded', type: 'popover', widthClass: 'w-60', props: { scope: 'word' } },
    { id: 'removeAccents', labelKey: 'removeAccents', icon: 'material-symbols-light:format-clear-rounded', type: 'action' },
    { id: 'removeEmptyLines', labelKey: 'removeEmptyLines', icon: 'material-symbols-light:format-line-spacing-rounded', type: 'action' },
    { id: 'normalizeSpaces', labelKey: 'normalizeSpaces', icon: 'material-symbols-light:space-bar-rounded', type: 'action' },
    { id: 'removeCssComments', labelKey: 'removeCssComments', icon: 'material-symbols-light:code-off-rounded', type: 'action' },
    { id: 'sortLines', labelKey: 'sortLines', icon: 'material-symbols-light:sort-by-alpha-rounded', type: 'action' },
    { id: 'splitLines', labelKey: 'splitLines', icon: 'material-symbols-light:view-list-outline-rounded', type: 'popover', widthClass: 'w-80' },
    { id: 'listFormat', labelKey: 'listFormat', icon: 'material-symbols-light:format-list-numbered-rounded', type: 'popover', widthClass: 'w-56' },
    { id: 'seo', labelKey: 'seo', icon: 'material-symbols-light:analytics-outline-rounded', type: 'popover', widthClass: 'w-72' },
    { id: 'undo', labelKey: 'undo', icon: 'material-symbols-light:undo-rounded', type: 'action' },
    { id: 'download', labelKey: 'download', icon: 'material-symbols-light:download-rounded', type: 'popover', widthClass: 'w-60', alignClass: 'right-0' },
    { id: 'clearAll', labelKey: 'clearAll', icon: 'material-symbols-light:delete-sweep-outline-rounded', type: 'action' }
]