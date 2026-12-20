const MAX_HISTORY = 20

export const useReviseEditor = () => {
    const { t } = useI18n()
    const { showAlert, askConfirm } = useReviseDialog()

    const text = useState<string>('revise-text', () => '')
    const history = useState<string[]>('revise-history', () => [])
    const activePopover = useState<string | null>('revise-active-popover', () => null)
    const isMobileMenuOpen = useState<boolean>('revise-mobile-menu', () => false)
    const copied = useState<boolean>('revise-copied', () => false)

    const pushHistory = () => {
        const current = text.value
        if (history.value[history.value.length - 1] === current) return
        history.value.push(current)
        if (history.value.length > MAX_HISTORY) history.value.shift()
    }

    const applyTransform = (fn: (current: string) => string) => {
        pushHistory()
        text.value = fn(text.value)
    }

    const undo = () => {
        const previous = history.value.pop()
        if (previous !== undefined) text.value = previous
    }

    const stats = computed(() => {
        const val = text.value
        const chars = val.replace(/[\r\n]/g, '').length
        const words = (val.match(/\S+/g) || []).length
        const lines = val.length === 0 ? 0 : (val.match(/\n/g) || []).length + 1
        const readingMinutes = words === 0 ? 0 : Math.ceil(words / 200)
        return { chars, words, lines, readingMinutes }
    })

    const splitLines = computed(() =>
        text.value.split('\n').filter(line => line.trim().length > 0)
    )

    const seoStats = computed(() => calculateSeoStats(text.value))

    const runRemoveChars = async (chars: string) => {
        if (!chars) {
            await showAlert(t('revise.alert.removeCharsEmpty.message'), t('revise.alert.removeCharsEmpty.title'), 'tabler:alert-circle')
            return false
        }
        try {
            applyTransform(current => removeCharactersText(current, chars))
            return true
        } catch {
            await showAlert(t('revise.alert.removeCharsError.message'), t('revise.alert.removeCharsError.title'), 'tabler:alert-circle')
            return false
        }
    }

    const runJoinFormat = (separator: string) =>
        applyTransform(current => joinTextWithSeparator(current, separator))

    const runReplace = async (findText: string, replaceWith: string) => {
        if (!findText) {
            await showAlert(t('revise.alert.replaceError.message'), t('revise.alert.replaceError.title'), 'tabler:alert-circle')
            return false
        }
        applyTransform(current => current.replaceAll(findText, replaceWith))
        return true
    }

    const runCase = (type: CaseType) => applyTransform(current => transformCase(current, type))

    const runAffix = async (scope: 'line' | 'word', position: AffixPosition, affixText: string) => {
        if (!affixText) {
            await showAlert(t('revise.alert.affixEmpty.message'), t('revise.alert.affixEmpty.title'), 'tabler:alert-circle')
            return false
        }
        applyTransform(current =>
            scope === 'line'
                ? applyLineAffix(current, affixText, position)
                : applyWordAffix(current, affixText, position)
        )
        return true
    }

    const runRemoveAffix = async (affixText: string) => {
        if (!affixText) {
            await showAlert(t('revise.alert.affixRemoveEmpty.message'), t('revise.alert.affixRemoveEmpty.title'), 'tabler:alert-circle')
            return false
        }
        applyTransform(current => current.replaceAll(affixText, ''))
        return true
    }

    const runListFormat = (mode: 'number' | 'remove') =>
        applyTransform(current => formatLinesAsList(current, mode))

    const clearAll = async () => {
        const confirmed = await askConfirm(
            t('revise.confirm.clearAll.message'),
            t('revise.confirm.clearAll.title'),
            'tabler:trash-x'
        )
        if (confirmed) applyTransform(() => '')
    }

    const isToolDisabled = (id: string) => id === 'undo' && history.value.length === 0

    const runInstantAction = (id: string) => {
        if (id === 'undo') return undo()
        if (id === 'clearAll') return clearAll()
        const transform = INSTANT_TRANSFORMS[id]
        if (transform) applyTransform(transform)
    }

    const copyText = async (customText?: string) => {
        const targetText = customText ?? text.value
        if (!targetText) return false

        try {
            await navigator.clipboard.writeText(targetText)
            if (customText === undefined) {
                copied.value = true
                setTimeout(() => { copied.value = false }, 1500)
            }
            return true
        } catch {
            await showAlert(t('revise.alert.copyError.message'), t('revise.alert.copyError.title'), 'tabler:alert-circle')
            return false
        }
    }


    const downloadTxt = async (rawFilename: string) => {
        const filename = rawFilename.trim()
        if (!filename) {
            await showAlert(t('revise.alert.downloadEmptyFilename.message'), t('revise.alert.downloadEmptyFilename.title'), 'tabler:alert-circle')
            return false
        }
        if (!text.value) {
            await showAlert(t('revise.alert.downloadEmpty.message'), t('revise.alert.downloadEmpty.title'), 'tabler:info-circle')
            return false
        }

        const finalName = filename.toLowerCase().endsWith('.txt') ? filename : `${filename}.txt`
        const blob = new Blob([text.value], { type: 'text/plain;charset=utf-8' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = finalName
        link.click()
        URL.revokeObjectURL(url)
        return true
    }

    const togglePopover = (name: string) => {
        activePopover.value = activePopover.value === name ? null : name
    }

    const closeAllPopovers = () => {
        activePopover.value = null
    }

    return {
        text,
        history,
        activePopover,
        isMobileMenuOpen,
        copied,
        stats,
        splitLines,
        seoStats,
        undo,
        isToolDisabled,
        runInstantAction,
        runRemoveChars,
        runJoinFormat,
        runReplace,
        runCase,
        runAffix,
        runRemoveAffix,
        runListFormat,
        copyText,
        downloadTxt,
        togglePopover,
        closeAllPopovers
    }
}