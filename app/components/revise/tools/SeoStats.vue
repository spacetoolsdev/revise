<script setup lang="ts">
const { text, seoStats } = useReviseEditor()
</script>

<template>
    <div>
        <ReviseToolsPopoverHeader
            :title="$t('revise.popover.seo.title')"
            help-key="revise.popover.seo.help"
        />

        <p v-if="!text.trim()" class="text-xs text-app-text-secondary py-2">
            {{ $t('revise.popover.seo.placeholder') }}
        </p>

        <p v-else-if="!seoStats.length" class="text-xs text-app-text-secondary py-2">
            {{ $t('revise.popover.seo.noRelevantWords') }}
        </p>

        <div v-else class="max-h-64 overflow-y-auto space-y-1.5 pr-1">
            <div
                v-for="item in seoStats"
                :key="item.term"
                class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md bg-app-bg border border-app-border text-xs"
            >
                <span class="font-semibold text-revise-brand truncate">
                    {{ item.term }}
                </span>
                <span class="shrink-0 flex items-center gap-1.5 font-bold text-app-text">
                    <span>{{ item.count }}</span>
                    <span
                        :class="[
                            'text-[11px] font-semibold',
                            item.status === 'high'
                                ? 'text-red-500'
                                : item.status === 'ideal'
                                  ? 'text-revise-brand'
                                  : 'text-app-text-secondary font-normal'
                        ]"
                    >
                        {{ item.status === 'high' ? `${item.density}%` : `(${item.density}%)` }}
                    </span>
                </span>
            </div>
        </div>
    </div>
</template>