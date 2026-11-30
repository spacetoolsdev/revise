<script setup lang="ts">
const { tm, rt } = useI18n()
const { dialog, activeHelpKey, closeDialog, closeHelp } = useReviseDialog()

interface HelpBlock {
    label: string
    text: string
    bullets: string[]
}

const resolveMessage = (msg: unknown): string => {
    if (!msg) return ''
    if (typeof msg === 'string') return msg
    return rt(msg as Parameters<typeof rt>[0])
}

const helpItems = computed<HelpBlock[]>(() => {
    if (!activeHelpKey.value) return []
    const raw = (tm as (key: string) => unknown)(`${activeHelpKey.value}.items`)
    if (!Array.isArray(raw)) return []

    return raw.map((item: Record<string, unknown>) => ({
        label: resolveMessage(item?.label),
        text: resolveMessage(item?.text),
        bullets: Array.isArray(item?.bullets) ? item.bullets.map(resolveMessage) : []
    }))
})
</script>

<template>
    <Teleport to="body">
        <div
            v-if="dialog.isOpen"
            @click.self="closeDialog(false)"
            class="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
            <div class="w-full max-w-sm rounded-xl border border-app-border bg-app-card p-5 shadow-xl space-y-4">
                <div class="flex items-center gap-2.5 pb-2 border-b border-app-border">
                    <Icon :name="`material-symbols-light:${dialog.icon}-outline-rounded`" class="text-2xl text-revise-brand" />
                    <h3 class="text-sm font-bold text-app-text">{{ dialog.title }}</h3>
                </div>

                <p class="text-xs text-app-text-secondary leading-relaxed">
                    {{ dialog.message }}
                </p>

                <div class="flex items-center justify-end gap-2 pt-1">
                    <button
                        v-if="dialog.type === 'confirm'"
                        type="button"
                        @click="closeDialog(false)"
                        class="px-3 py-1.5 rounded-lg bg-app-bg border border-app-border text-xs font-medium text-app-text hover:bg-app-border/40 transition-colors cursor-pointer"
                    >
                        {{ $t('revise.modal.buttons.cancel') }}
                    </button>
                    <button
                        type="button"
                        @click="closeDialog(true)"
                        class="px-3.5 py-1.5 rounded-lg bg-revise-brand hover:bg-revise-brand-hover text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                        {{ dialog.type === 'confirm' ? $t('revise.modal.buttons.confirm') : $t('revise.modal.buttons.ok') }}
                    </button>
                </div>
            </div>
        </div>

        <div
            v-if="activeHelpKey"
            @click.self="closeHelp"
            class="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
            <div class="w-full max-w-md rounded-xl border border-app-border bg-app-card shadow-xl overflow-hidden">
                <div class="flex items-center justify-between px-4 py-3 border-b border-app-border">
                    <h3 class="text-sm font-bold text-revise-brand">
                        {{ $t(`${activeHelpKey}.title`) }}
                    </h3>
                    <button
                        type="button"
                        @click="closeHelp"
                        :aria-label="$t('revise.tooltip.close')"
                        class="p-1 rounded-lg text-app-text-secondary hover:text-app-text cursor-pointer"
                    >
                        <Icon name="material-symbols-light:close-rounded" class="text-xl block" />
                    </button>
                </div>

                <div class="p-4 space-y-3 max-h-[70vh] overflow-y-auto text-xs text-app-text-secondary leading-relaxed">
                    <div v-for="(item, idx) in helpItems" :key="idx" class="space-y-1">
                        <p>
                            <strong v-if="item.label" class="text-app-text mr-1 font-semibold">{{ item.label }} </strong>
                            <span>{{ item.text }}</span>
                        </p>
                        <ul v-if="item.bullets.length" class="list-disc pl-5 space-y-0.5 text-app-text">
                            <li v-for="(bullet, bIdx) in item.bullets" :key="bIdx">{{ bullet }}</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </Teleport>
</template>