<script setup lang="ts">
defineProps<{
    tool: ReviseToolItem
}>()

defineEmits<{
    done: []
}>()

const components: Record<string, ReturnType<typeof resolveComponent>> = {
    replace: resolveComponent('ReviseToolsReplace'),
    removeChars: resolveComponent('ReviseToolsRemoveChars'),
    joinFormat: resolveComponent('ReviseToolsJoinFormat'),
    case: resolveComponent('ReviseToolsCase'),
    affix: resolveComponent('ReviseToolsAffix'),
    wordAffix: resolveComponent('ReviseToolsAffix'),
    splitLines: resolveComponent('ReviseToolsSplitLines'),
    listFormat: resolveComponent('ReviseToolsListFormat'),
    seo: resolveComponent('ReviseToolsSeoStats'),
    download: resolveComponent('ReviseToolsDownload')
}
</script>

<template>
    <component
        :is="components[tool.id]"
        v-bind="tool.props"
        @done="$emit('done')"
    />
</template>