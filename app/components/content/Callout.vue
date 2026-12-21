<script setup lang="ts">
import { ark } from '@ark-ui/vue/factory'
import { css } from 'styled-system/css'

type CalloutType = 'note' | 'tip' | 'important' | 'warning' | 'caution'

const props = withDefaults(defineProps<{ type?: CalloutType; title?: string }>(), { type: 'note' })

const meta: Record<CalloutType, { label: string; icon: string }> = {
  note: { label: 'Note', icon: 'i-lucide-info' },
  tip: { label: 'Tip', icon: 'i-lucide-lightbulb' },
  important: { label: 'Important', icon: 'i-lucide-message-square-warning' },
  warning: { label: 'Warning', icon: 'i-lucide-triangle-alert' },
  caution: { label: 'Caution', icon: 'i-lucide-octagon-alert' },
}

const box = css({
  my: '6',
  px: '3.5',
  py: '2.5',
  rounded: 'lg',
  bg: 'ink',
  color: 'bg',
  fontSize: 'sm',
  lineHeight: 'relaxed',
  fontWeight: 'medium',
  '& p': { my: '0' },
  '& :is(p, li, strong, em, a, code)': { color: 'inherit' },
  '& a': { textDecorationColor: '[color-mix(in srgb, currentColor 45%, transparent)]' },
  '& a:focus-visible': { outlineColor: 'bg' },
  '& ::selection': { bg: 'bg/25' },
  '& > :first-child': { mt: '0' },
  '& > :last-child': { mb: '0' },
})

const label = css({
  display: 'flex',
  alignItems: 'center',
  gap: '2',
  mb: '1!',
  fontSize: '2xs',
  fontWeight: 'semibold',
  letterSpacing: 'wider',
  textTransform: 'uppercase',
  opacity: '0.7',
})
</script>

<template>
  <ark.aside :class="box" :aria-label="props.title || meta[props.type].label">
    <ark.p :class="label">
      <ark.span :class="meta[props.type].icon" aria-hidden="true" />
      {{ props.title || meta[props.type].label }}
    </ark.p>
    <slot />
  </ark.aside>
</template>
