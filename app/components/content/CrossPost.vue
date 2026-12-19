<script setup lang="ts">
import { ark } from '@ark-ui/vue/factory'
import { css } from 'styled-system/css'

defineProps<{ link: string; website: string }>()

const box = css({
  display: 'flex',
  alignItems: 'center',
  gap: '2',
  px: '4',
  py: '2',
  my: '6',
  rounded: 'md',
  borderWidth: '1px',
  borderStyle: 'dashed',
  borderColor: 'ink/20',
  bg: 'ink/5',
  fontSize: 'sm',
  color: 'ink.muted',
})
const linkClass = css({ color: 'ink', fontWeight: 'medium' })
</script>

<template>
  <ark.div :class="box">
    <ark.span class="i-lucide-arrow-left-right" aria-hidden="true" />
    <ark.span>Cross-posted on <ark.a :href="link" target="_blank" rel="noopener" :class="linkClass">{{ website }}</ark.a>.</ark.span>
  </ark.div>
</template>
