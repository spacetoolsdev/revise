<script setup lang="ts">
defineProps<{
    title: string
    helpKey?: string
}>()

const { openHelp } = useReviseDialog()
</script>

<template>
    <div class="flex items-center justify-between gap-2 mb-2">
        <span class="text-xs font-semibold text-app-text-secondary">
            {{ title }}
        </span>
        <button
            v-if="helpKey"
            type="button"
            @click.stop="openHelp(helpKey)"
            :title="$t('revise.tooltip.help')"
            :aria-label="$t('revise.tooltip.help')"
            class="text-app-text-secondary hover:text-revise-brand transition-colors cursor-pointer flex items-center justify-center"
        >
            <Icon name="material-symbols-light:help-outline-rounded" class="text-lg" />
        </button>
    </div>
</template>