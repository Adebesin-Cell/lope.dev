<script setup lang="ts">
import type { VNode } from 'vue'
import { css } from 'styled-system/css'
import { trackAccent } from '~/utils/accent'

const slots = defineSlots<{ default(): VNode[] }>()

function findCode(nodes: unknown): string {
  if (!Array.isArray(nodes)) return ''
  for (const node of nodes as VNode[]) {
    const code = node?.props?.code ?? findCode(node?.children)
    if (code) return code
  }
  return ''
}

const html = computed(() => findCode(slots.default?.()))
const stage = ref<HTMLElement>()

onMounted(async () => {
  await import('@ark-ui/web/color-picker')
  const article = stage.value?.closest<HTMLElement>('article')
  if (article) trackAccent(article)
})

const frame = css({
  my: '8',
  mx: { md: '[min(0px, calc(50% - min(29rem, 50vw - 5rem)))]' },
  borderWidth: '1px',
  borderColor: 'ink/10',
  rounded: '2xl',
  overflow: 'hidden',
})
const body = css({
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
  gap: { base: '6', md: '8' },
  p: { base: '4', md: '8' },
  bg: 'bg',
  color: 'ink',
})
const picker = css({
  '& ark-color-picker': { maxW: 'full', gap: '5' },
  '& ark-color-picker-label': { fontSize: 'xl', fontWeight: 'semibold' },
  '& ark-color-picker-area, & ark-color-picker-area-background': { rounded: 'xl' },
  '& ark-color-picker-area': { h: { base: '48', md: '60' } },
  '& ark-color-picker-area-thumb, & ark-color-picker-channel-slider-thumb': { boxSize: '6', borderWidth: '3px' },
})
const source = css({ borderTopWidth: '1px', borderColor: 'ink/10', '& pre': { my: '0', rounded: '[0]', borderWidth: '0' } })
const summary = css({
  px: '4',
  py: '3',
  fontSize: 'sm',
  color: 'ink.muted',
  cursor: 'pointer',
  _hover: { color: 'ink' },
  _focusVisible: { outline: '[2px solid]', outlineColor: 'ink/60', outlineOffset: '[-2px]' },
})
</script>

<template>
  <div :class="['accent-scope', frame]">
    <div :class="['not-prose', body]" data-demo="accent">
      <AccentPreview />
      <div ref="stage" :class="picker" v-html="html" />
    </div>
    <details :class="source">
      <summary :class="summary">See the HTML</summary>
      <slot />
    </details>
  </div>
</template>

<style>
.accent-scope {
  --colors-accent: var(--post-accent, #7755ff);
  --colors-accent-fg: var(--post-accent-fg, #fff);
}

.accent-tint {
  background: color-mix(in oklab, var(--colors-accent) 14%, var(--colors-bg));
}

.prose-article[data-accent] .prose-content :where(p, li) a {
  text-decoration-color: color-mix(in srgb, var(--post-accent), var(--colors-ink));
  text-decoration-thickness: 2px;
}

.prose-article[data-accent] ::selection {
  background: var(--post-accent);
  color: var(--post-accent-fg);
}
</style>
