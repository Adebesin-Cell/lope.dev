<script setup lang="ts">
import { ark } from '@ark-ui/vue/factory'
import { Toc, type TocItemData } from '@ark-ui/vue/toc'
import { css } from 'styled-system/css'

interface Item extends TocItemData {
  text: string
}

const route = useRoute()
const items = ref<Item[]>([])

function collect() {
  const main = document.querySelector('main')
  const els = main
    ? Array.from(main.querySelectorAll<HTMLElement>('[data-toc][id], .prose-content :where(h2, h3, h4)[id]'))
    : []

  items.value = els
    .map((el) => ({
      value: el.id,
      text: el.dataset.toc || el.textContent?.trim() || '',
      depth: /^H[234]$/.test(el.tagName) ? Number(el.tagName[1]) : 2,
    }))
    .filter((i) => i.value && i.text)
}

onMounted(() => nextTick(collect))
watch(
  () => route.fullPath,
  () => nextTick(collect),
)

const root = css({
  position: 'fixed',
  insetStart: '5',
  top: '24',
  zIndex: '40',
  display: { base: 'none', lg: 'block' },
})
const trigger = css({ display: 'grid', placeItems: 'center', w: '9', h: '9', color: 'ink.muted' })
const triggerIcon = css({ fontSize: 'lg' })
const panel = css({
  position: 'absolute',
  insetStart: '0',
  top: '[100%]',
  w: { lg: '52', xl: '72' },
  maxH: '[calc(100vh-10rem)]',
  overflowY: 'auto',
  pt: '2',
  pb: '5',
  ps: '2',
  pe: '4',
})
const row = css({
  mt: '2',
  lineHeight: '[1.5]',
  '&[data-depth="3"]': { ps: '[0.8rem]' },
  '&[data-depth="4"]': { ps: '[1.6rem]' },
})
const link = css({
  display: 'inline',
  fontSize: 'sm',
  color: 'ink.muted',
  textDecoration: 'underline',
  textDecorationColor: 'transparent',
  textUnderlineOffset: '4px',
  boxDecorationBreak: 'clone',
  px: '0.5',
  mx: '-0.5',
  rounded: 'sm',
  transition: 'colors',
  _hover: { color: 'ink', textDecorationColor: 'ink/60' },
  '&[data-active]': { color: 'ink' },
})
</script>

<template>
  <ClientOnly>
    <Toc.Root
      v-if="items.length"
      :items="items"
      :multiple="false"
      root-margin="-10% 0px -75% 0px"
      :class="['toc-nav', root]"
    >
      <ark.button type="button" :class="['toc-trigger', trigger]" aria-label="On this page">
        <ark.span :class="['i-lucide-menu', triggerIcon]" aria-hidden="true" />
      </ark.button>

      <Toc.Nav aria-label="On this page">
        <Toc.List :class="['toc-panel', panel]">
          <Toc.Item v-for="i in items" :key="i.value" :item="i" :class="row">
            <Toc.Link :href="`#${i.value}`" :class="link">{{ i.text }}</Toc.Link>
          </Toc.Item>
        </Toc.List>
      </Toc.Nav>
    </Toc.Root>
  </ClientOnly>
</template>

<style scoped>
.toc-trigger {
  opacity: 0.35;
  transition: opacity 0.2s ease;
}
.toc-nav:hover .toc-trigger,
.toc-nav:focus-within .toc-trigger {
  opacity: 1;
}

.toc-panel {
  opacity: 0;
  transform: translateX(-6px);
  pointer-events: none;
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}
.toc-nav:hover .toc-panel,
.toc-nav:focus-within .toc-panel {
  opacity: 1;
  transform: none;
  pointer-events: auto;
}

@media (prefers-reduced-motion: reduce) {
  .toc-trigger,
  .toc-panel {
    transition: opacity 0.2s ease;
    transform: none;
  }
}
</style>
