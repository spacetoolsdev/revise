<script setup lang="ts">
const emit = defineEmits<{ done: [] }>()
const { runRemoveChars } = useReviseEditor()
const chars = ref('')

const handleApply = async () => {
    const ok = await runRemoveChars(chars.value)
    if (ok) {
        chars.value = ''
        emit('done')
    }
}
</script>

<template>
    <div class="space-y-2.5">
        <div>
            <ReviseToolsPopoverHeader :title="$t('revise.popover.removeChars.label')"
                help-key="revise.popover.removeChars.help" />
            <div class="relative">
                <input v-model="chars" type="text" :placeholder="$t('revise.popover.removeChars.placeholder')"
                    @keydown.enter.prevent="handleApply"
                    class="w-full h-9 pl-2.5 pr-7 rounded-md bg-app-bg border border-app-border text-sm text-app-text focus:outline-none focus:border-revise-brand transition-colors" />
                <button v-if="chars" type="button" @click="chars = ''" :title="$t('revise.tooltip.clearInput')"
                    class="absolute right-2 top-1/2 -translate-y-1/2 text-app-text-secondary hover:text-app-text cursor-pointer">
                    <Icon name="material-symbols-light:close-rounded" class="text-base block" />
                </button>
            </div>
        </div>

        <button type="button" @click="handleApply"
            class="w-full py-2 px-3 rounded-md bg-revise-brand hover:bg-revise-brand-hover text-white text-xs font-semibold transition-colors cursor-pointer">
            {{ $t('revise.popover.removeChars.button') }}
        </button>
    </div>
</template>