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

const frame = css({ my: '8', borderWidth: '1px', borderColor: 'ink/10', rounded: '2xl', overflow: 'hidden' })
const body = css({
  display: 'flex',
  flexDirection: { base: 'column', md: 'row' },
  alignItems: { base: 'center', md: 'stretch' },
  gap: '3',
  p: { base: '3', md: '5' },
})
const panel = css({
  w: { base: 'full', md: '72' },
  flexShrink: '0',
  p: '4',
  rounded: 'xl',
  bg: 'bg',
  boxShadow: '[0 8px 24px -12px rgb(0 0 0 / 0.35)]',
  '& > *': { maxW: 'full', h: 'full' },
  '& ark-color-picker-area': { flexGrow: '1' },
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
    <div :class="['not-prose', 'accent-tint', body]">
      <div ref="stage" :class="panel" v-html="html" />
      <AccentPreview />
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
