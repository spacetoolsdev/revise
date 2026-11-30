<script setup lang="ts">
const emit = defineEmits<{ done: [] }>()
const { runJoinFormat } = useReviseEditor()

const handleSelect = (separator: string) => {
    runJoinFormat(separator)
    emit('done')
}
</script>

<template>
    <div>
        <ReviseToolsPopoverHeader
            :title="$t('revise.popover.joinFormat.title')"
            help-key="revise.popover.joinFormat.help"
        />

        <div class="max-h-64 overflow-y-auto space-y-1.5 pr-1">
            <button
                v-for="opt in FORMAT_OPTIONS"
                :key="opt.value"
                type="button"
                @click="handleSelect(opt.value)"
                class="w-full px-2.5 py-2 rounded-md bg-app-bg hover:bg-revise-brand text-app-text hover:text-white border border-app-border text-xs text-left transition-colors cursor-pointer group"
            >
                <div class="font-medium">
                    {{ $t(`revise.popover.joinFormat.options.${opt.key}.title`) }}
                </div>
                <div class="flex items-center gap-1 text-[11px] text-app-text-secondary group-hover:text-white/85 mt-0.5">
                    <Icon name="material-symbols-light:visibility-outline-rounded" class="text-sm shrink-0" />
                    <span>{{ $t(`revise.popover.joinFormat.options.${opt.key}.preview`) }}</span>
                </div>
            </button>
        </div>
    </div>
</template>