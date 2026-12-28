<script setup lang="ts">
import { Clipboard } from '@ark-ui/vue/clipboard'
import { ark } from '@ark-ui/vue/factory'
import { css } from 'styled-system/css'

const props = defineProps<{
  code?: string
  language?: string | null
  filename?: string | null
  highlights?: number[]
  meta?: string | null
  class?: string | null
}>()

const translations = { triggerLabel: (copied: boolean) => (copied ? 'Copied' : 'Copy code') }

const wrap = css({ position: 'relative' })
const copyButton = css({ position: 'absolute', insetEnd: '2', top: '2', display: 'inline-flex', alignItems: 'center', rounded: 'md', p: '1.5', color: 'ink.muted', transition: 'all', _hover: { color: 'ink' } })
</script>

<template>
  <Clipboard.Root :model-value="props.code" :timeout="1500" :translations="translations" :class="['group', wrap]">
    <pre :class="props.class"><slot /></pre>
    <Clipboard.Trigger v-if="props.code" :class="['copy-code', copyButton]">
      <Clipboard.Indicator as-child>
        <ark.span class="i-lucide-copy" aria-hidden="true" />
        <template #copied>
          <ark.span class="i-lucide-check" aria-hidden="true" />
        </template>
      </Clipboard.Indicator>
    </Clipboard.Trigger>
  </Clipboard.Root>
</template>

<style>
pre code .line {
  display: block;
}

.copy-code {
  opacity: 0;
}

.group:hover .copy-code,
.copy-code:focus-visible {
  opacity: 1;
}

@media (hover: none) {
  .copy-code {
    opacity: 0.6;
  }
}
</style>
