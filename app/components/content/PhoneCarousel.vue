<script setup lang="ts">
import { ark } from '@ark-ui/vue/factory'
import { css } from 'styled-system/css'
import { Carousel, useCarousel } from '@ark-ui/vue/carousel'

type Slide = { src: string, alt: string, caption?: string }

const props = defineProps<{
  slides: Slide[]
  label?: string
  bg?: string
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
  spacing: '20px',
  padding: 'calc(50% - var(--w) / 2)',
  translations: {
    prevTrigger: 'Previous screen',
    nextTrigger: 'Next screen',
    item: (index, count) => `${index + 1} of ${count}`,
  },
}))
const active = computed(() => carousel.value.page)
const { step } = useCarouselStep()

const current = computed(() => props.slides[active.value])

const stage = css({
  '--w': { base: '200px', md: '232px' },
  '--h': 'calc(var(--w) * 844 / 390)',
  '--bezel': '9px',
  '--top': '28px',
  position: 'relative',
  width: '[100vw]',
  ml: '[calc(50% - 50vw)]',
  my: '10',
  pt: '10',
  pb: '6',
  overflow: 'hidden',
  bg: 'var(--stage-bg)',
  boxShadow: '[inset 0 0 120px rgba(0, 0, 0, 0.18)]',
})

const strip = css({
  pt: 'var(--top)',
  pb: 'var(--bezel)',
  outline: 'none',
  '&::-webkit-scrollbar': { display: 'none' },
  '&:focus-visible + [data-phone]': { outline: '[3px solid white]', outlineOffset: '[4px]' },
})

const slide = css({
  width: 'var(--w)',
  height: 'var(--h)',
  rounded: '[14px]',
  overflow: 'hidden',
  bg: 'white',
  boxShadow: '[0 18px 30px -12px rgba(0, 0, 0, 0.45)]',
  transition: '[transform 0.3s ease, opacity 0.3s ease]',
  '&[data-active=false]': { transform: '[scale(0.92)]', opacity: 0.8 },
  _motionReduce: { transition: '[none]' },
  '& img': { width: 'full', height: 'full', objectFit: 'cover', objectPosition: 'top', display: 'block', m: '0' },
})

const phone = css({
  position: 'absolute',
  top: '10',
  left: '[50%]',
  transform: '[translateX(-50%)]',
  boxSizing: 'content-box',
  width: 'var(--w)',
  height: 'var(--h)',
  rounded: '[40px]',
  borderStyle: 'solid',
  borderColor: '[#111]',
  borderWidth: '[var(--top) var(--bezel) var(--bezel)]',
  boxShadow: '[0 0 0 1.5px #3a3a3a, 0 30px 50px -18px rgba(0, 0, 0, 0.6)]',
  pointerEvents: 'none',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '[calc(var(--top) * -1 + 8px)]',
    left: '[50%]',
    transform: '[translateX(-50%)]',
    width: '[30%]',
    height: '[12px]',
    rounded: 'full',
    bg: '[#2a2a2a]',
  },
})

const bar = css({
  display: 'grid',
  gridTemplateColumns: '[auto 4rem auto]',
  justifyContent: 'center',
  alignItems: 'center',
  columnGap: '4',
  rowGap: '2',
  mt: '6',
  px: '4',
  color: 'white',
})

const btn = css({
  display: 'grid',
  placeItems: 'center',
  width: '10',
  height: '10',
  flex: 'none',
  rounded: 'full',
  bg: '[rgba(0, 0, 0, 0.28)]',
  color: 'white',
  cursor: 'pointer',
  transition: '[background 0.15s]',
  _hover: { bg: '[rgba(0, 0, 0, 0.45)]' },
  _focusVisible: { outline: '[2px solid white]', outlineOffset: '[2px]' },
  _disabled: { opacity: 0.35, cursor: 'not-allowed' },
})

const sr = css({ srOnly: true })

const count = css({
  textAlign: 'center',
  fontSize: 'sm',
  fontWeight: 'semibold',
  fontVariantNumeric: 'tabular-nums',
})

const caption = css({
  gridColumn: '[1 / -1]',
  justifySelf: 'center',
  width: '[min(100%, 22rem)]',
  minHeight: { base: '[3lh]', sm: '[2lh]' },
  textAlign: 'center',
  fontSize: 'sm',
  lineHeight: 'snug',
  textWrap: 'balance',
  overflowWrap: 'anywhere',
})
</script>

<template>
  <Carousel.RootProvider
    ref="root"
    :value="carousel"
    :class="stage"
    :style="{ '--stage-bg': props.bg ?? '#E5649A' }"
    :aria-label="props.label ?? 'Screenshots'"
  >
    <Carousel.ItemGroup role="group" aria-label="Screens, use the arrow keys" aria-live="off" :class="strip" tabindex="0">
      <Carousel.Item
        v-for="(s, i) in props.slides"
        :key="s.src"
        :index="i"
        snap-align="center"
        :class="slide"
        :data-active="i === active"
      >
        <img :src="near ? s.src : undefined" :alt="s.alt" width="390" height="844" loading="lazy" decoding="async">
      </Carousel.Item>
    </Carousel.ItemGroup>
    <ark.div :class="phone" data-phone aria-hidden="true" />
    <Carousel.Control :class="bar">
      <Carousel.PrevTrigger :class="btn" @click.capture="step($event, carousel, -1)">
        <ark.span class="i-lucide-arrow-left" aria-hidden="true" />
      </Carousel.PrevTrigger>
      <ark.span :class="count" aria-hidden="true">{{ active + 1 }}/{{ props.slides.length }}</ark.span>
      <Carousel.NextTrigger :class="btn" @click.capture="step($event, carousel, 1)">
        <ark.span class="i-lucide-arrow-right" aria-hidden="true" />
      </Carousel.NextTrigger>
      <ark.p :class="caption" aria-live="polite">
        <ark.span :class="sr">Screen {{ active + 1 }} of {{ props.slides.length }}: </ark.span>{{ current?.caption ?? current?.alt }}
      </ark.p>
    </Carousel.Control>
  </Carousel.RootProvider>
</template>
