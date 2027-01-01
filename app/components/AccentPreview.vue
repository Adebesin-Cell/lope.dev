<script setup lang="ts">
import { css } from 'styled-system/css'
import { button } from 'styled-system/recipes'

const SHADES = Array.from({ length: 20 }, (_, i) => {
  const column = i % 5
  const row = Math.floor(i / 5)
  return `color-mix(in oklab, color-mix(in oklab, var(--colors-accent), var(--accent-near) ${row * 33}%), white ${column * 20}%)`
})

const updates = ref(true)
const weekly = ref(true)
const saved = refAutoReset(false, 1500)
const progress = computed(() => (updates.value ? (weekly.value ? 100 : 50) : 0))
const isChecked = (event: Event) => (event as CustomEvent<{ checked: boolean }>).detail.checked

onMounted(() => {
  import('@ark-ui/web/switch')
  import('@ark-ui/web/checkbox')
})

const board = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '3',
  flex: '1',
  w: 'full',
  minW: '0',
  '--accent-near': 'oklch(from var(--colors-accent) l c calc(h + 50))',
})
const tile = css({ rounded: 'xl', overflow: 'hidden', bg: 'bg', boxShadow: '[0 8px 24px -12px rgb(0 0 0 / 0.35)]' })
const poster = css({
  gridColumn: '1 / -1',
  position: 'relative',
  minH: '40',
  gap: '4',
  p: '5',
  rounded: 'xl',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  color: 'accent.fg',
  bgImage: '[linear-gradient(135deg, var(--colors-accent), var(--accent-near))]',
  boxShadow: '[0 8px 24px -12px rgb(0 0 0 / 0.35)]',
})
const headline = css({
  fontSize: { base: '4xl', md: '5xl' },
  fontWeight: 'bold',
  letterSpacing: 'tight',
  lineHeight: '[1]',
})
const serif = css({ fontFamily: 'serif', fontStyle: 'italic', fontWeight: 'normal' })
const pill = css({
  px: '3',
  py: '1.5',
  rounded: 'full',
  bg: 'white',
  color: 'black',
  fontSize: 'xs',
  fontWeight: 'medium',
})
const palette = css({ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gridTemplateRows: 'repeat(4, 1fr)' })
const controls = css({
  p: '4',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: '3.5',
  fontSize: 'sm',
})
const EDGE = '[inset 0 0 0 1px color-mix(in srgb, var(--colors-ink) 18%, transparent)]'
const row = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  cursor: 'pointer',
  transition: '[opacity 0.15s]',
  '&[data-disabled]': { opacity: '0.4', cursor: 'not-allowed' },
})
const focusRing = {
  '&[data-focus-visible]': { outline: '[2px solid]', outlineColor: 'ink/60', outlineOffset: '[2px]' },
} as const
const toggle = css({
  flexShrink: '0',
  w: '8',
  h: '5',
  p: '0.5',
  rounded: 'full',
  bg: 'accent',
  boxShadow: EDGE,
  transition: '[background-color 0.15s]',
  '&[data-state=unchecked]': { bg: 'ink/22' },
  ...focusRing,
})
const thumb = css({
  boxSize: '4',
  rounded: 'full',
  bg: 'accent.fg',
  transform: 'translateX(0.75rem)',
  transition: '[transform 0.15s]',
  '&[data-state=unchecked]': { transform: 'none', bg: 'white' },
  _motionReduce: { transition: '[none]' },
})
const check = css({
  flexShrink: '0',
  boxSize: '5',
  p: '0.5',
  rounded: 'sm',
  bg: 'accent',
  color: 'accent.fg',
  boxShadow: EDGE,
  '&[data-state=unchecked]': { bg: 'transparent', boxShadow: '[inset 0 0 0 1px var(--colors-ink-muted)]' },
  ...focusRing,
})
const checkIcon = css({ display: 'block', boxSize: '4' })
const bar = css({ h: '1.5', rounded: 'full', bg: 'ink/10', overflow: 'hidden' })
const fill = css({
  h: 'full',
  rounded: 'full',
  boxShadow: EDGE,
  bg: 'accent',
  transition: '[width 0.2s ease-out]',
  _motionReduce: { transition: '[none]' },
})
</script>

<template>
  <div :class="board">
    <div :class="poster" aria-hidden="true">
      <div :class="headline">One colour,<br /><span :class="serif">everywhere</span></div>
      <span :class="pill">Start building</span>
    </div>
    <div :class="[tile, palette]" aria-hidden="true">
      <div v-for="shade in SHADES" :key="shade" :style="{ background: shade }" />
    </div>
    <div :class="[tile, controls]">
      <ark-switch default-checked @checkedchange="updates = isChecked($event)">
        <label :class="row">
          <ark-switch-label>Updates</ark-switch-label>
          <ark-switch-control :class="toggle"><ark-switch-thumb :class="thumb" /></ark-switch-control>
          <ark-switch-hidden-input />
        </label>
      </ark-switch>
      <ark-checkbox default-checked :disabled.attr="updates ? null : ''" @checkedchange="weekly = isChecked($event)">
        <label :class="row">
          <ark-checkbox-label>Weekly</ark-checkbox-label>
          <ark-checkbox-control :class="check">
            <ark-checkbox-indicator><span :class="['i-lucide-check', checkIcon]" /></ark-checkbox-indicator>
          </ark-checkbox-control>
          <ark-checkbox-hidden-input />
        </label>
      </ark-checkbox>
      <div :class="bar" aria-hidden="true"><div :class="fill" :style="{ width: `${progress}%` }" /></div>
      <button type="button" :class="button({ variant: 'accent' })" @click="saved = true">
        <span aria-live="polite">{{ saved ? 'Saved' : 'Save' }}</span>
      </button>
    </div>
  </div>
</template>
