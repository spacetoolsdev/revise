<script setup lang="ts">
const { isMobileMenuOpen, isToolDisabled, runInstantAction } = useReviseEditor()
const selectedTool = ref<ReviseToolItem | null>(null)

const closeDrawer = () => {
    isMobileMenuOpen.value = false
    selectedTool.value = null
}

const handleSelect = (tool: ReviseToolItem) => {
    if (isToolDisabled(tool.id)) return
    if (tool.type === 'popover') {
        selectedTool.value = tool
    } else {
        closeDrawer()
        runInstantAction(tool.id)
    }
}
</script>

<template>
    <Teleport to="body">
        <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0"
            enter-to-class="opacity-100" leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100" leave-to-class="opacity-0">
            <div v-if="isMobileMenuOpen" @click.self="closeDrawer"
                class="fixed inset-0 z-50 bg-black/50 flex justify-end md:hidden">
                <div class="w-4/5 max-w-xs h-full bg-app-card border-l border-app-border flex flex-col">
                    <div class="flex items-center justify-between px-4 py-3 border-b border-app-border">
                        <h3 class="text-sm font-bold text-revise-brand">
                            {{ selectedTool ? $t(`revise.mobile.tools.${selectedTool.labelKey}`) :
                                $t('revise.mobile.menu.title') }}
                        </h3>
                        <button type="button" @click="closeDrawer"
                            class="p-1 rounded-lg text-app-text-secondary hover:text-app-text cursor-pointer">
                            <Icon name="material-symbols-light:close-rounded" class="text-xl block" />
                        </button>
                    </div>

                    <div class="flex-1 overflow-y-auto p-3">
                        <div v-if="selectedTool" class="space-y-4">
                            <ReviseToolsRenderer :tool="selectedTool" @done="closeDrawer" />
                            <button type="button" @click="selectedTool = null"
                                class="w-full py-2 px-3 rounded-lg bg-app-bg border border-app-border text-xs font-medium text-app-text flex items-center justify-center gap-1.5 cursor-pointer">
                                <Icon name="material-symbols-light:arrow-back-rounded" class="text-base" />
                                <span>{{ $t('revise.mobile.menu.back') }}</span>
                            </button>
                        </div>

                        <ul v-else class="space-y-1.5">
                            <li v-for="tool in REVISE_TOOLS" :key="tool.id">
                                <button type="button" :disabled="isToolDisabled(tool.id)" @click="handleSelect(tool)"
                                    class="w-full px-3 py-2.5 rounded-lg bg-app-bg hover:bg-app-border/40 text-xs text-app-text flex items-center gap-3 transition-colors cursor-pointer disabled:opacity-40 disabled:pointer-events-none">
                                    <Icon :name="tool.icon" class="text-xl text-revise-brand shrink-0" />
                                    <span>{{ $t(`revise.mobile.tools.${tool.labelKey}`) }}</span>
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>