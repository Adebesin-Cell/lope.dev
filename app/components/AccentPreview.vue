<script setup lang="ts">
import { css } from 'styled-system/css'
import { button } from 'styled-system/recipes'

const updates = ref(true)
const saved = refAutoReset(false, 1500)
const isChecked = (event: Event) => (event as CustomEvent<{ checked: boolean }>).detail.checked

onMounted(() => {
  import('@ark-ui/web/switch')
  import('@ark-ui/web/checkbox')
})

const EDGE = '[inset 0 0 0 1px color-mix(in srgb, var(--colors-ink) 18%, transparent)]'
const column = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '5',
  minW: '0',
  '--accent-near': 'oklch(from var(--colors-accent) l c calc(h + 50))',
})
const poster = css({
  flex: '1',
  minH: { base: '72', md: '80' },
  p: { base: '6', md: '8' },
  rounded: '2xl',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  color: 'accent.fg',
  bgImage: '[linear-gradient(155deg, var(--colors-accent) 35%, var(--accent-near))]',
  boxShadow: EDGE,
})
const headline = css({
  fontSize: { base: '5xl', md: '6xl' },
  fontWeight: 'bold',
  letterSpacing: 'tighter',
  lineHeight: '[1]',
})
const blurb = css({ mt: '5', mb: '6', maxW: '64', fontSize: 'md', lineHeight: 'normal' })
const serif = css({ fontFamily: 'serif', fontStyle: 'italic', fontWeight: 'normal' })
const pill = css({
  px: '5',
  py: '2.5',
  rounded: 'full',
  bg: 'accent.fg',
  color: 'accent',
  fontSize: 'sm',
  fontWeight: 'semibold',
})
const controls = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: { base: '4', md: '6' },
  fontSize: 'sm',
})
const save = css({ ms: 'auto' })
const row = css({
  display: 'flex',
  alignItems: 'center',
  gap: '2',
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
</script>

<template>
  <div :class="column">
    <div :class="poster" aria-hidden="true">
      <div :class="headline">One colour,<br /><span :class="serif">everywhere</span></div>
      <p :class="blurb">Pick a colour and everything on this card goes with it.</p>
      <span :class="pill">Start building</span>
    </div>
    <div :class="controls">
      <ark-switch default-checked @checkedchange="updates = isChecked($event)">
        <label :class="row">
          <ark-switch-label>Updates</ark-switch-label>
          <ark-switch-control :class="toggle"><ark-switch-thumb :class="thumb" /></ark-switch-control>
          <ark-switch-hidden-input />
        </label>
      </ark-switch>
      <ark-checkbox default-checked :disabled.attr="updates ? null : ''">
        <label :class="row">
          <ark-checkbox-label>Weekly</ark-checkbox-label>
          <ark-checkbox-control :class="check">
            <ark-checkbox-indicator><span :class="['i-lucide-check', checkIcon]" /></ark-checkbox-indicator>
          </ark-checkbox-control>
          <ark-checkbox-hidden-input />
        </label>
      </ark-checkbox>
      <button type="button" :class="[button({ variant: 'accent' }), save]" @click="saved = true">
        <span aria-live="polite">{{ saved ? 'Saved' : 'Save' }}</span>
      </button>
    </div>
  </div>
</template>
