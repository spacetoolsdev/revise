<script setup lang="ts">
definePageMeta({
    layout: 'revise'
})

const { t, locale } = useI18n()
const { site } = useAppConfig()
const ogImageUrl = `${site.url}/revise/og-image.png`

useSeoMeta({
    title: () => t('revise.seo.title'),
    description: () => t('revise.seo.description'),
    ogTitle: () => t('revise.seo.title'),
    ogDescription: () => t('revise.seo.description'),
    ogImage: ogImageUrl,
    ogImageAlt: () => t('revise.seo.ogAlt'),
    twitterTitle: () => t('revise.seo.title'),
    twitterDescription: () => t('revise.seo.description'),
    twitterImage: ogImageUrl,
    twitterImageAlt: () => t('revise.seo.ogAlt')
})

useSchemaOrg([
    defineSoftwareApp({
        '@type': 'WebApplication',
        name: `Revise - ${site.name}`,
        description: () => t('revise.seo.description'),
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        inLanguage: () => locale.value,
        offers: {
            price: 0,
            priceCurrency: 'USD'
        }
    })
])

const { text, activePopover, isMobileMenuOpen, closeAllPopovers, undo } = useReviseEditor()
const { dialog, activeHelpKey, closeDialog, closeHelp } = useReviseDialog()

const handleGlobalClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement | null
    if (!target?.closest('[data-revise-popover]')) {
        closeAllPopovers()
    }
}

const handleKeydown = (event: KeyboardEvent) => {
    const tag = (document.activeElement as HTMLElement | null)?.tagName
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z' && !event.shiftKey && tag !== 'TEXTAREA' && tag !== 'INPUT') {
        event.preventDefault()
        undo()
        return
    }

    if (event.key !== 'Escape') return
    if (dialog.value.isOpen) return closeDialog(false)
    if (activeHelpKey.value) return closeHelp()
    if (isMobileMenuOpen.value) return (isMobileMenuOpen.value = false)
    if (activePopover.value) closeAllPopovers()
}

onMounted(() => {
    document.addEventListener('click', handleGlobalClick)
    document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
    document.removeEventListener('click', handleGlobalClick)
    document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
    <main class="w-full mx-auto max-w-7xl px-6 py-16 lg:py-24 flex flex-col gap-4 lg:gap-8">
        <header class="w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
                <h1 class="text-2xl sm:text-3xl font-bold tracking-tight text-app-text">
                    {{ $t('revise.main.title') }}
                </h1>
                <p class="text-sm text-app-text-secondary mt-1">
                    {{ $t('revise.main.subtitle') }}
                </p>
            </div>
        </header>

        <section class="bg-app-card border border-app-border rounded-xl">
            <ReviseTopToolbar />

            <textarea
                v-model="text"
                rows="14"
                :placeholder="$t('revise.main.placeholder')"
                class="w-full p-4 bg-app-bg text-sm text-app-text font-sans leading-relaxed resize-y focus:outline-none block"
            />

            <ReviseBottomToolbar />
        </section>

        <ReviseMobileDrawer />
        <ReviseDialogs />
    </main>
</template>