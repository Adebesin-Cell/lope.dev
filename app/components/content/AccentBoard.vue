<script setup lang="ts">
import type { Color } from '@ark-ui/web/color-picker'
import { css } from 'styled-system/css'
import { colorPicker } from 'styled-system/recipes'
import { trackAccent } from '~/utils/accent'

const styles = colorPicker()
const html = `<ark-color-picker class="${styles.root}" role="group" aria-label="Accent colour" inline default-value="#7755ff">
  <ark-color-picker-area class="${styles.area}">
    <ark-color-picker-area-background class="${styles.areaBackground}"></ark-color-picker-area-background>
    <ark-color-picker-area-thumb class="${styles.areaThumb}"></ark-color-picker-area-thumb>
  </ark-color-picker-area>
  <ark-color-picker-channel-slider class="${styles.slider}" channel="hue">
    <ark-color-picker-channel-slider-track class="${styles.sliderTrack}"></ark-color-picker-channel-slider-track>
    <ark-color-picker-channel-slider-thumb class="${styles.sliderThumb}"></ark-color-picker-channel-slider-thumb>
  </ark-color-picker-channel-slider>
</ark-color-picker>`

const frame = ref<HTMLElement>()
const reactHost = shallowRef<HTMLElement>()
const setReactHost = (el: unknown) => {
  reactHost.value = el instanceof HTMLElement ? el : undefined
}
const VuePicker = shallowRef<Component>()
let unmountReact: (() => void) | undefined
let gone = false

const { stop } = useIntersectionObserver(
  frame,
  ([entry]) => {
    if (!entry?.isIntersecting) return
    stop()
    mountPickers()
  },
  { rootMargin: '400px' },
)

async function mountPickers() {
  const [vue, { mountReact }] = await Promise.all([
    import('~/demos/AccentPicker.vue'),
    import('~/demos/mount-react.js'),
    import('@ark-ui/web/tabs'),
  ])
  if (gone || !reactHost.value) return

  VuePicker.value = vue.default
  unmountReact = mountReact(reactHost.value)

  const article = frame.value?.closest<HTMLElement>('article')
  if (article) trackAccent(article)

  await nextTick()
  const [source, ...late] = frame.value?.querySelectorAll('ark-color-picker') ?? []
  const value = source?.api?.value.toString('hsba')
  if (value) for (const picker of late) picker.value = value
}

onBeforeUnmount(() => {
  gone = true
  unmountReact?.()
})

const TABS = [
  { value: 'html', label: 'HTML', icon: 'i-logos-html-5' },
  { value: 'react', label: 'React', icon: 'i-logos-react' },
  { value: 'vue', label: 'Vue', icon: 'i-logos-vue' },
]

const SHADES = Array.from({ length: 25 }, (_, i) => {
  const row = Math.floor(i / 5)
  return `color-mix(in oklab, color-mix(in oklab, var(--colors-accent), var(--accent-near) ${row * 25}%), white ${(i % 5) * 20}%)`
})

const hex = ref('#7755FF')
const ratio = computed(() => {
  const [r, g, b] = [1, 3, 5].map((i) => Number.parseInt(hex.value.slice(i, i + 2), 16)) as [number, number, number]
  return contrastOn([r, g, b]).toFixed(1)
})
useEventListener(
  () => frame.value?.closest<HTMLElement>('article'),
  'valuechange',
  (event: Event) => {
    if ((event.target as Element).localName !== 'ark-color-picker') return
    hex.value = (event as CustomEvent<{ value: Color }>).detail.value.toString('hex')
  },
  { capture: true },
)

const SHADOW = '[0 12px 28px -10px rgb(40 10 60 / 0.28)]'
const board = css({
  my: '8',
  mx: { md: '[min(0px, calc(50% - min(32rem, 50vw - 5rem)))]' },
  p: { base: '4', md: '5' },
  display: 'grid',
  gridTemplateColumns: { base: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
  gap: { base: '4', md: '5' },
  rounded: '2xl',
  '--accent-near': 'oklch(from var(--colors-accent) l c calc(h + 50))',
})
const side = css({
  display: { base: 'grid', md: 'flex' },
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  flexDirection: 'column',
  gap: { base: '4', md: '5' },
})
const middle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: { base: '4', md: '5' },
  order: { base: '-1', md: '0' },
})
const desktop = css({ hideBelow: 'md' })
const tile = css({ rounded: 'xl', overflow: 'hidden', bg: 'bg', boxShadow: SHADOW })
const square = css({ aspectRatio: { base: 'square', md: 'auto' }, flex: { md: '[1 1 0]' } })
const toolbar = css({
  flexShrink: '0',
  display: 'grid',
  gridTemplateColumns: 'repeat(5, 1fr)',
  alignItems: 'center',
  justifyItems: 'center',
  h: '11',
  color: 'ink.muted',
  '& > :last-child': { w: 'full', h: 'full', display: 'grid', placeItems: 'center', bg: 'accent/14', color: 'ink' },
})
const photo = css({
  position: 'relative',
  isolation: 'isolate',
  bgImage: '[url(/images/blog/building-for-the-web/blossom.webp)]',
  bgSize: 'cover',
  bgPosition: '[51% 50%]',
  gridColumn: '1 / -1',
  aspectRatio: { base: '[4 / 3]', md: 'auto' },
  flex: { md: '1' },
  _after: {
    content: '""',
    position: 'absolute',
    inset: '0',
    mixBlendMode: 'soft-light',
    opacity: '0.8',
    bgImage: '[linear-gradient(120deg, var(--colors-accent), var(--accent-near))]',
  },
})
const contrast = css({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  p: '4',
  bg: 'accent!',
  color: 'accent.fg',
})
const specimen = css({
  fontSize: { base: '7xl', md: '[8rem]' },
  fontWeight: 'bold',
  letterSpacing: 'tighter',
  lineHeight: '[1]',
})
const ratioRow = css({
  display: 'flex',
  alignItems: 'baseline',
  justifyContent: 'space-between',
  fontSize: 'sm',
  fontWeight: 'medium',
  fontVariantNumeric: 'tabular-nums',
})
const palette = css({
  display: 'flex',
  flexDirection: 'column',
  aspectRatio: { base: 'square', md: 'auto' },
  flex: { md: '[1 1 3.5rem]' },
})
const swatches = css({
  flex: '1',
  display: 'grid',
  gridTemplateColumns: 'repeat(5, 1fr)',
  gridTemplateRows: 'repeat(5, 1fr)',
})
const paletteBar = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  h: '14',
  ps: '4',
  pe: '2.5',
  fontSize: 'sm',
  fontWeight: 'medium',
})
const plus = css({ display: 'grid', placeItems: 'center', boxSize: '9', rounded: 'md', bg: 'accent/14' })
const curves = css({ position: 'relative', h: { base: '32', md: '44' } })
const curvesLabel = css({
  position: 'absolute',
  insetX: '4',
  top: '3',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  fontSize: 'sm',
  fontWeight: 'medium',
})
const curvesLine = css({ display: 'block', w: 'full', h: 'full' })

const panel = css({
  '& ark-color-picker': { maxW: 'full', gap: '4' },
  '& ark-color-picker-area, & ark-color-picker-area-background': { rounded: '[0]' },
  '& ark-color-picker-area': { h: '56' },
  '& ark-color-picker-channel-slider': { mx: '4' },
})
const list = css({
  display: 'grid!',
  gridTemplateColumns: 'repeat(3, 1fr)',
  position: 'relative',
  isolation: 'isolate',
  m: '3',
  p: '1',
  rounded: 'lg',
  bg: 'ink/8',
})
const trigger = css({
  h: '8',
  rounded: 'md',
  fontSize: 'sm',
  fontWeight: 'medium',
  color: 'ink.muted',
  cursor: 'pointer',
  _selected: { color: 'accent.fg' },
})
const indicator = css({
  position: 'absolute',
  zIndex: '-1',
  left: '[var(--left)]',
  top: '[var(--top)]',
  w: '[var(--width)]',
  h: '[var(--height)]',
  rounded: 'md',
  bg: 'accent',
  transition: '[left 0.2s ease-out, width 0.2s ease-out]',
  _motionReduce: { transition: '[none]' },
})
const host = css({ minH: '[15.75rem]' })
const details = css({ p: '4', display: 'flex', flexDirection: 'column', gap: '4' })
const ramp = css({
  h: '3',
  rounded: 'full',
  bgImage: '[linear-gradient(to right, var(--colors-accent), var(--accent-near))]',
})
const hexRow = css({ display: 'flex', alignItems: 'center', gap: '3', fontSize: 'sm' })
const hexValue = css({
  flex: '1',
  display: 'flex',
  alignItems: 'center',
  gap: '2',
  h: '8',
  px: '2',
  rounded: 'sm',
  borderWidth: '1px',
  borderColor: 'ink/22',
  fontFamily: 'mono',
})
const chip = css({ boxSize: '4', rounded: 'sm', bg: 'accent' })
const note = css({ display: 'flex', alignItems: 'center', gap: '2', fontSize: 'sm', color: 'ink.muted' })
</script>

<template>
  <div ref="frame" :class="['not-prose', 'accent-scope', 'accent-tint', board]">
    <div :class="side" aria-hidden="true">
      <div :class="[tile, toolbar, desktop]">
        <span class="i-lucide-pencil" />
        <span class="i-lucide-crop" />
        <span class="i-lucide-scan" />
        <span class="i-lucide-image" />
        <span><span class="i-lucide-ellipsis" /></span>
      </div>
      <div :class="[tile, photo]" />
    </div>

    <div :class="middle">
      <ark-tabs :class="[tile, panel]" default-value="html">
        <ark-tabs-list :class="list" aria-label="Framework">
          <ark-tabs-trigger v-for="tab in TABS" :key="tab.value" :value="tab.value">
            <button type="button" :class="trigger">{{ tab.label }}</button>
          </ark-tabs-trigger>
          <ark-tabs-indicator :class="indicator" />
        </ark-tabs-list>
        <ark-tabs-content
          v-for="tab in TABS"
          :key="tab.value"
          :value="tab.value"
          :hidden="tab.value !== 'html' || undefined"
        >
          <div v-if="tab.value === 'html'" :class="host" v-html="html" />
          <div v-else-if="tab.value === 'react'" :ref="setReactHost" :class="host" />
          <div v-else :class="host"><component :is="VuePicker" v-if="VuePicker" /></div>
          <div :class="details">
            <div :class="ramp" aria-hidden="true" />
            <div :class="hexRow">
              HEX <span :class="hexValue"><span :class="chip" aria-hidden="true" />{{ hex }}</span>
            </div>
            <div :class="note">
              <span :class="tab.icon" aria-hidden="true" />
              {{ tab.value === 'html' ? 'Plain HTML' : `Rendered by ${tab.label}` }}
            </div>
          </div>
        </ark-tabs-content>
      </ark-tabs>

      <div :class="[tile, curves]" aria-hidden="true">
        <svg :class="curvesLine" viewBox="0 0 300 160" preserveAspectRatio="none">
          <path d="M0 120C50 120 70 70 120 74s70 46 110 30 50-62 70-62v118H0Z" fill="var(--accent-near)" fill-opacity="0.22" />
          <path d="M0 96C60 40 100 52 150 92s90 42 150-8v76H0Z" fill="var(--colors-accent)" fill-opacity="0.28" />
          <path d="M0 120C50 120 70 70 120 74s70 46 110 30 50-62 70-62" fill="none" stroke="var(--accent-near)" stroke-width="2" vector-effect="non-scaling-stroke" />
          <path d="M0 96C60 40 100 52 150 92s90 42 150-8" fill="none" stroke="var(--colors-accent)" stroke-width="2" vector-effect="non-scaling-stroke" />
        </svg>
        <div :class="curvesLabel">Curves <span class="i-lucide-ellipsis" /></div>
      </div>
    </div>

    <div :class="side" aria-hidden="true">
      <div :class="[tile, square, contrast]">
        <span :class="specimen">Aa</span>
        <span :class="ratioRow">Contrast <span>{{ ratio }}:1</span></span>
      </div>
      <div :class="[tile, palette]">
        <div :class="swatches">
          <span v-for="shade in SHADES" :key="shade" :style="{ background: shade }" />
        </div>
        <div :class="[paletteBar, desktop]">
          Color palette <span :class="plus"><span class="i-lucide-plus" /></span>
        </div>
      </div>
    </div>
  </div>
</template>
