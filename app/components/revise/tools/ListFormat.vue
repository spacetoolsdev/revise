<script setup lang="ts">
const emit = defineEmits<{ done: [] }>()
const { runListFormat } = useReviseEditor()

const apply = (mode: 'number' | 'remove') => {
    runListFormat(mode)
    emit('done')
}
</script>

<template>
    <div>
        <ReviseToolsPopoverHeader
            :title="$t('revise.popover.list.title')"
            help-key="revise.popover.list.help"
        />
        <div class="flex flex-col gap-2">
            <button
                type="button"
                @click="apply('number')"
                class="w-full py-1.5 px-2.5 rounded-md bg-revise-brand hover:bg-revise-brand-hover text-white text-xs font-medium transition-colors cursor-pointer"
            >
                {{ $t('revise.popover.list.apply') }}
            </button>
            <button
                type="button"
                @click="apply('remove')"
                class="w-full py-1.5 px-2.5 rounded-md bg-app-bg hover:bg-app-border/50 border border-app-border text-xs text-app-text transition-colors cursor-pointer"
            >
                {{ $t('revise.popover.list.remove') }}
            </button>
        </div>
    </div>
</template>