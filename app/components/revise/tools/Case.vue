<script setup lang="ts">

const emit = defineEmits<{ done: [] }>()
const { runCase } = useReviseEditor()

const options: { type: CaseType; labelKey: string }[] = [
    { type: 'sentence', labelKey: 'revise.popover.case.sentence' },
    { type: 'title', labelKey: 'revise.popover.case.titleCase' },
    { type: 'camel', labelKey: 'revise.popover.case.camel' },
    { type: 'lower', labelKey: 'revise.popover.case.lower' },
    { type: 'upper', labelKey: 'revise.popover.case.upper' },
    { type: 'capitalize', labelKey: 'revise.popover.case.capitalize' }
]

const selectCase = (type: CaseType) => {
    runCase(type)
    emit('done')
}
</script>

<template>
    <div>
        <ReviseToolsPopoverHeader
            :title="$t('revise.popover.case.title')"
            help-key="revise.popover.case.help"
        />
        <div class="flex flex-col gap-1.5">
            <button
                v-for="opt in options"
                :key="opt.type"
                type="button"
                @click="selectCase(opt.type)"
                class="w-full py-1.5 px-2.5 rounded-md bg-app-bg hover:bg-revise-brand hover:text-white border border-app-border text-xs text-app-text text-left transition-colors cursor-pointer"
            >
                {{ $t(opt.labelKey) }}
            </button>
        </div>
    </div>
</template>