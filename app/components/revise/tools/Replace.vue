<script setup lang="ts">
const emit = defineEmits<{ done: [] }>()
const { runReplace } = useReviseEditor()
const replaceFind = ref('')
const replaceWith = ref('')

const handleReplace = async () => {
    const ok = await runReplace(replaceFind.value, replaceWith.value)
    if (ok) {
        replaceFind.value = ''
        replaceWith.value = ''
        emit('done')
    }
}
</script>

<template>
    <div class="space-y-2.5">
        <div>
            <ReviseToolsPopoverHeader
                :title="$t('revise.popover.replace.findLabel')"
                help-key="revise.popover.replace.help"
            />
            <input
                v-model="replaceFind"
                type="text"
                :placeholder="$t('revise.popover.replace.findPlaceholder')"
                @keydown.enter.prevent="handleReplace"
                class="w-full h-9 px-2.5 rounded-md bg-app-bg border border-app-border text-sm text-app-text focus:outline-none focus:border-revise-brand transition-colors"
            />
        </div>

        <div>
            <label class="block text-xs font-semibold text-app-text-secondary mb-1">
                {{ $t('revise.popover.replace.replaceLabel') }}
            </label>
            <input
                v-model="replaceWith"
                type="text"
                :placeholder="$t('revise.popover.replace.replacePlaceholder')"
                @keydown.enter.prevent="handleReplace"
                class="w-full h-9 px-2.5 rounded-md bg-app-bg border border-app-border text-sm text-app-text focus:outline-none focus:border-revise-brand transition-colors"
            />
        </div>

        <button
            type="button"
            @click="handleReplace"
            class="w-full py-2 px-3 rounded-md bg-revise-brand hover:bg-revise-brand-hover text-white text-xs font-semibold transition-colors cursor-pointer"
        >
            {{ $t('revise.popover.replace.button') }}
        </button>
    </div>
</template>