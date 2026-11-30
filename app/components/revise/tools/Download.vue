<script setup lang="ts">
const emit = defineEmits<{ done: [] }>()
const { downloadTxt } = useReviseEditor()

const today = new Date().toISOString().slice(0, 10)
const filename = ref(`revise-${today}.txt`)

const handleDownload = async () => {
    const ok = await downloadTxt(filename.value)
    if (ok) emit('done')
}
</script>

<template>
    <div class="space-y-2.5">
        <div>
            <ReviseToolsPopoverHeader :title="$t('revise.popover.download.title')" />
            <input
                v-model="filename"
                type="text"
                :placeholder="$t('revise.popover.download.placeholder')"
                @keydown.enter.prevent="handleDownload"
                class="w-full h-9 px-2.5 rounded-md bg-app-bg border border-app-border text-sm text-app-text focus:outline-none focus:border-revise-brand transition-colors"
            />
        </div>

        <button
            type="button"
            @click="handleDownload"
            class="w-full py-2 px-3 rounded-md bg-revise-brand hover:bg-revise-brand-hover text-white text-xs font-semibold transition-colors cursor-pointer"
        >
            {{ $t('revise.popover.download.button') }}
        </button>
    </div>
</template>