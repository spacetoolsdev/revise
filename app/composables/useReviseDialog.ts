export interface DialogState {
    isOpen: boolean
    type: 'alert' | 'confirm'
    title: string
    message: string
    icon: string
}

let resolver: ((value: boolean) => void) | null = null

export const useReviseDialog = () => {
    const { t } = useI18n()

    const dialog = useState<DialogState>('revise-dialog', () => ({
        isOpen: false,
        type: 'alert',
        title: '',
        message: '',
        icon: 'tabler:info-circle'
    }))

    const activeHelpKey = useState<string | null>('revise-help-key', () => null)

    const openDialog = (type: 'alert' | 'confirm', message: string, title?: string, icon = 'tabler:info-circle') => {
        dialog.value = {
            isOpen: true,
            type,
            title: title || t('revise.modal.default.title'),
            message,
            icon
        }
        return new Promise<boolean>(resolve => {
            resolver = resolve
        })
    }

    const showAlert = (message: string, title?: string, icon = 'tabler:info-circle') =>
        openDialog('alert', message, title, icon)

    const askConfirm = (message: string, title: string, icon = 'tabler:help-circle') =>
        openDialog('confirm', message, title, icon)

    const closeDialog = (confirmed = false) => {
        dialog.value.isOpen = false

        resolver?.(confirmed)
        resolver = null
    }

    const openHelp = (key: string) => {
        activeHelpKey.value = key
    }

    const closeHelp = () => {
        activeHelpKey.value = null
    }

    return {
        dialog,
        activeHelpKey,
        showAlert,
        askConfirm,
        closeDialog,
        openHelp,
        closeHelp
    }
}