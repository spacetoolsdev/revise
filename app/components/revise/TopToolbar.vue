<script setup lang="ts">
const {
    text,
    activePopover,
    isMobileMenuOpen,
    copied,
    isToolDisabled,
    runInstantAction,
    copyText,
    togglePopover,
    closeAllPopovers
} = useReviseEditor()

const handleToolClick = (tool: ReviseToolItem) => {
    if (isToolDisabled(tool.id)) return
    if (tool.type === 'popover') {
        togglePopover(tool.id)
    } else {
        closeAllPopovers()
        runInstantAction(tool.id)
    }
}
</script>

<template>
    <div
        class="flex items-center justify-between gap-2 px-3 py-2 border-b border-app-border bg-app-card/60 rounded-t-xl">
        <div class="hidden md:flex items-center flex-wrap gap-1">
            <div v-for="tool in REVISE_TOOLS" :key="tool.id" class="relative" data-revise-popover>
                <button type="button" :disabled="isToolDisabled(tool.id)" :title="$t(`revise.tooltip.${tool.labelKey}`)"
                    :aria-label="$t(`revise.tooltip.${tool.labelKey}`)" @click="handleToolClick(tool)" :class="[
                        'h-8 w-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 disabled:pointer-events-none',
                        activePopover === tool.id
                            ? 'bg-revise-brand text-white'
                            : 'text-app-text-secondary hover:text-app-text hover:bg-app-bg'
                    ]">
                    <Icon :name="tool.icon" class="text-2xl" />
                </button>

                <Transition enter-active-class="transition duration-150 ease-out"
                    enter-from-class="opacity-0 translate-y-1" enter-to-class="opacity-100 translate-y-0"
                    leave-active-class="transition duration-100 ease-in" leave-from-class="opacity-100 translate-y-0"
                    leave-to-class="opacity-0 translate-y-1">
                    <div v-if="tool.type === 'popover' && activePopover === tool.id" :class="[
                        'absolute top-full mt-2 z-40 p-3 rounded-xl border border-app-border bg-app-card shadow-lg',
                        tool.widthClass || 'w-60',
                        tool.alignClass || 'left-0'
                    ]">
                        <ReviseToolsRenderer :tool="tool" @done="closeAllPopovers" />
                    </div>
                </Transition>
            </div>
        </div>

        <button type="button" @click="isMobileMenuOpen = true" :title="$t('revise.tooltip.openMobileMenu')"
            :aria-label="$t('revise.tooltip.openMobileMenu')"
            class="md:hidden h-8 w-8 rounded-lg flex items-center justify-center text-app-text-secondary hover:text-app-text hover:bg-app-bg transition-colors cursor-pointer">
            <Icon name="material-symbols-light:menu-rounded" class="text-xl" />
        </button>

        <button type="button" :disabled="!text" @click="copyText()"
            class="ml-auto h-8 px-2.5 rounded-lg bg-revise-brand hover:bg-revise-brand-hover text-white font-medium text-xs transition-colors cursor-pointer flex items-center gap-1.5 shrink-0 disabled:opacity-40 disabled:pointer-events-none">
            <Icon
                :name="copied ? 'material-symbols-light:check-rounded' : 'material-symbols-light:content-copy-outline-rounded'"
                class="text-lg" />
            <span>{{ copied ? $t('revise.main.buttons.copied') : $t('revise.main.buttons.copy') }}</span>
        </button>
    </div>
</template>