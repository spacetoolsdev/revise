<script setup lang="ts">

const props = defineProps<{
    scope: 'line' | 'word'
}>()

const emit = defineEmits<{ done: [] }>()
const { runAffix, runRemoveAffix } = useReviseEditor()
const affixText = ref('')

const baseKey = computed(() =>
    props.scope === 'line' ? 'revise.popover.affix' : 'revise.popover.wordAffix'
)

const handleApply = async (position: AffixPosition) => {
    const ok = await runAffix(props.scope, position, affixText.value)
    if (ok) emit('done')
}

const handleRemove = async () => {
    const ok = await runRemoveAffix(affixText.value)
    if (ok) emit('done')
}
</script>

<template>
    <div class="space-y-2.5">
        <div>
            <ReviseToolsPopoverHeader
                :title="$t(`${baseKey}.label`)"
                :help-key="`${baseKey}.help`"
            />
            <input
                v-model="affixText"
                type="text"
                :placeholder="$t(`${baseKey}.placeholder`)"
                class="w-full h-9 px-2.5 rounded-md bg-app-bg border border-app-border text-sm text-app-text focus:outline-none focus:border-revise-brand transition-colors"
            />
        </div>

        <div class="grid grid-cols-2 gap-2">
            <button
                type="button"
                @click="handleApply('prefix')"
                class="py-1.5 px-2.5 rounded-md bg-revise-brand hover:bg-revise-brand-hover text-white text-xs font-medium transition-colors cursor-pointer"
            >
                {{ $t(`${baseKey}.prefix`) }}
            </button>
            <button
                type="button"
                @click="handleApply('suffix')"
                class="py-1.5 px-2.5 rounded-md bg-revise-brand hover:bg-revise-brand-hover text-white text-xs font-medium transition-colors cursor-pointer"
            >
                {{ $t(`${baseKey}.suffix`) }}
            </button>
        </div>

        <button
            type="button"
            @click="handleRemove"
            class="w-full py-1.5 px-2.5 rounded-md bg-app-bg hover:bg-app-border/50 border border-app-border text-xs text-app-text transition-colors cursor-pointer"
        >
            {{ $t(`${baseKey}.remove`) }}
        </button>
    </div>
</template>