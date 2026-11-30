<script setup lang="ts">
const { splitLines, copyText } = useReviseEditor()
const copiedIndex = ref<number | null>(null)

const handleCopyLine = async (line: string, index: number) => {
    const ok = await copyText(line)
    if (ok) {
        copiedIndex.value = index
        setTimeout(() => {
            if (copiedIndex.value === index) copiedIndex.value = null
        }, 1000)
    }
}
</script>

<template>
    <div>
        <ReviseToolsPopoverHeader
            :title="$t('revise.popover.split.title')"
            help-key="revise.popover.split.help"
        />

        <p v-if="!splitLines.length" class="text-xs text-app-text-secondary py-2">
            {{ $t('revise.popover.split.placeholder') }}
        </p>

        <div v-else class="max-h-64 overflow-y-auto space-y-1.5 pr-1">
            <div
                v-for="(line, index) in splitLines"
                :key="`${index}-${line.slice(0, 12)}`"
                :class="[
                    'flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md bg-app-bg border text-xs transition-colors',
                    copiedIndex === index ? 'border-revise-brand' : 'border-app-border'
                ]"
            >
                <span class="truncate text-app-text">{{ line.trim() }}</span>
                <button
                    type="button"
                    @click="handleCopyLine(line, index)"
                    :title="$t('revise.popover.split.copyLineTooltip', { number: index + 1 })"
                    class="shrink-0 p-1 rounded hover:bg-app-card text-app-text-secondary hover:text-app-text transition-colors cursor-pointer"
                >
                    <Icon
                        :name="copiedIndex === index ? 'material-symbols-light:check-rounded' : 'material-symbols-light:content-copy-outline-rounded'"
                        class="text-base block"
                    />
                </button>
            </div>
        </div>
    </div>
</template>