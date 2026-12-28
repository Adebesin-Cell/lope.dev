<script setup lang="ts">
import { ark } from '@ark-ui/vue/factory'
import { css } from 'styled-system/css'
import { Carousel, useCarousel } from '@ark-ui/vue/carousel'

type Slide = { src: string, alt: string, caption?: string }

const props = defineProps<{
  slides: Slide[]
  label?: string
  width?: number
  height?: number
}>()

const root = ref()
const near = ref(false)
const { stop } = useIntersectionObserver(root, ([entry]) => {
  if (!entry?.isIntersecting)
    return
  near.value = true
  stop()
}, { rootMargin: '400px' })

const carousel = useCarousel(() => ({
  slideCount: props.slides.length,
  autoSize: true,
  spacing: '16px',
  padding: 'max(1.5rem, calc((100vw - 45rem) / 2))',
  translations: {
    prevTrigger: 'Previous slide',
    nextTrigger: 'Next slide',
    item: (index, count) => `${index + 1} of ${count}`,
  },
}))
const active = computed(() => carousel.value.page)
const { reducedMotion, step } = useCarouselStep()

const current = computed(() => props.slides[active.value])
const hasCaptions = computed(() => props.slides.some(s => s.caption))

const frame = css({
  '--w': 'min(720px, 86vw)',
  '--edge': 'max(1.5rem, calc((100vw - 45rem) / 2))',
  width: '[100vw]',
  ml: '[calc(50% - 50vw)]',
  my: '10',
})

const strip = css({
  outline: 'none',
  '&::-webkit-scrollbar': { display: 'none' },
  _focusVisible: { '& [data-active=true]': { outline: '[2px solid]', outlineColor: 'ink', outlineOffset: '[3px]' } },
})
const slide = css({
  width: 'var(--w)',
  aspectRatio: 'var(--ratio)',
  rounded: 'xl',
  overflow: 'hidden',
  bg: 'ink/5',
  '& img': { width: 'full', height: 'full', objectFit: 'cover', display: 'block', m: '0' },
})

const bar = css({
  display: 'grid',
  gridTemplateColumns: '[auto 4rem auto]',
  justifyContent: 'start',
  alignItems: 'center',
  columnGap: '4',
  rowGap: '2',
  mt: '4',
  px: 'var(--edge)',
})

const btn = css({
  display: 'grid',
  placeItems: 'center',
  width: '10',
  height: '10',
  rounded: 'full',
  borderWidth: '[1px]',
  borderColor: 'ink/15',
  color: 'ink',
  cursor: 'pointer',
  transition: '[background 0.15s]',
  _hover: { bg: 'ink/5' },
  _focusVisible: { outline: '[2px solid]', outlineColor: 'ink', outlineOffset: '[2px]' },
  _disabled: { opacity: 0.35, cursor: 'not-allowed' },
})

const count = css({
  textAlign: 'center',
  fontSize: 'sm',
  fontWeight: 'semibold',
  fontVariantNumeric: 'tabular-nums',
  color: 'ink.muted',
})

const caption = css({
  gridColumn: '[1 / -1]',
  justifySelf: 'start',
  width: '[min(100%, 32rem)]',
  minHeight: { base: '[3lh]', sm: '[2lh]' },
  textAlign: 'start',
  fontSize: 'sm',
  lineHeight: 'snug',
  textWrap: 'balance',
  color: 'ink.muted',
})

const sr = css({ srOnly: true })
</script>

<template>
  <Carousel.RootProvider
    ref="root"
    :value="carousel"
    :class="frame"
    :style="{ '--ratio': `${props.width ?? 16} / ${props.height ?? 9}` }"
    :aria-label="props.label ?? 'Slides'"
  >
    <Carousel.ItemGroup role="group" aria-label="Slides, use the arrow keys" aria-live="off" :class="strip" tabindex="0">
      <Carousel.Item
        v-for="(s, i) in props.slides"
        :key="s.src"
        :index="i"
        :class="slide"
        :data-active="i === active"
        @click="carousel.scrollToIndex(i, reducedMotion)"
      >
        <img :src="near ? s.src : undefined" :alt="s.alt" :width="props.width" :height="props.height" loading="lazy" decoding="async">
      </Carousel.Item>
    </Carousel.ItemGroup>
    <Carousel.Control :class="bar">
      <Carousel.PrevTrigger :class="btn" @click.capture="step($event, carousel, -1)">
        <ark.span class="i-lucide-arrow-left" aria-hidden="true" />
      </Carousel.PrevTrigger>
      <ark.span :class="count" aria-hidden="true">{{ active + 1 }}/{{ props.slides.length }}</ark.span>
      <Carousel.NextTrigger :class="btn" @click.capture="step($event, carousel, 1)">
        <ark.span class="i-lucide-arrow-right" aria-hidden="true" />
      </Carousel.NextTrigger>
      <ark.p :class="hasCaptions ? caption : sr" aria-live="polite">
        <ark.span :class="sr">Slide {{ active + 1 }} of {{ props.slides.length }}: </ark.span>{{ current?.caption ?? current?.alt }}
      </ark.p>
    </Carousel.Control>
  </Carousel.RootProvider>
</template>
