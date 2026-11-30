<script setup lang="ts">
const { t } = useI18n()
const { stats } = useReviseEditor()

const formattedReadingTime = computed(() => {
    const unit = t('revise.stats.readingTimeUnitMin')
    return stats.value.readingMinutes === 0
        ? `0 ${unit}`
        : `~ ${stats.value.readingMinutes} ${unit}`
})
</script>

<template>
    <div
        class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2.5 border-t border-app-border bg-app-card/60 rounded-b-xl text-xs select-none">
        <div class="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <span class="text-app-text-secondary">
                {{ $t('revise.stats.chars') }}:
                <strong class="text-app-text font-semibold">{{ stats.chars }}</strong>
            </span>

            <span class="text-app-text-secondary">
                {{ $t('revise.stats.words') }}:
                <strong class="text-app-text font-semibold">{{ stats.words }}</strong>
            </span>

            <span class="text-app-text-secondary">
                {{ $t('revise.stats.lines') }}:
                <strong class="text-app-text font-semibold">{{ stats.lines }}</strong>
            </span>
        </div>

        <span class="text-app-text-secondary">
            {{ $t('revise.stats.readingTime') }}:
            <strong class="text-app-text font-semibold">{{ formattedReadingTime }}</strong>
        </span>
    </div>
</template>