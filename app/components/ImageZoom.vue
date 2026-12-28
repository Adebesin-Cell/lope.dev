<script setup lang="ts">
import { ark } from '@ark-ui/vue/factory'
import { Carousel } from '@ark-ui/vue/carousel'
import { Dialog } from '@ark-ui/vue/dialog'
import { css } from 'styled-system/css'
import { unrefElement, type MaybeElement } from '@vueuse/core'

type Shot = { src: string; alt: string }

const open = ref(false)
const shots = ref<Shot[]>([])
const page = ref(0)
let opener: HTMLImageElement | undefined
const closeButton = ref<MaybeElement>()
const prevButton = ref<MaybeElement>()
const nextButton = ref<MaybeElement>()
const { step } = useCarouselStep()
let pressed = { x: 0, y: 0, touch: false }
const finalFocus = () => opener ?? null
const initialFocus = () => (unrefElement(closeButton) as HTMLElement | undefined) ?? null

const translations = {
  prevTrigger: 'Previous image',
  nextTrigger: 'Next image',
  item: (index: number, count: number) => `Image ${index + 1} of ${count}`,
}

function isZoomable(img: HTMLImageElement) {
  return (
    !!img.closest('main .prose-content') &&
    !img.closest('a, [aria-roledescription=carousel], [data-no-zoom]') &&
    !!img.getAttribute('src')
  )
}

function zoomables() {
  return [...document.querySelectorAll<HTMLImageElement>('main .prose-content img')].filter(isZoomable)
}

function show(img: HTMLImageElement) {
  const images = zoomables()
  shots.value = images.map((el) => ({ src: el.currentSrc || el.src, alt: el.alt }))
  page.value = images.indexOf(img)
  opener = img
  open.value = true
}

function target(e: Event) {
  return e.target instanceof HTMLImageElement && isZoomable(e.target) ? e.target : undefined
}

function onDocumentClick(e: MouseEvent) {
  const img = target(e)
  if (img) show(img)
}

function onDocumentKeydown(e: KeyboardEvent) {
  if (e.repeat || (e.key !== 'Enter' && e.key !== ' ')) return
  const img = target(e)
  if (!img) return
  e.preventDefault()
  show(img)
}

function markZoomables() {
  zoomables().forEach((img) => {
    img.style.cursor = 'zoom-in'
    img.tabIndex = 0
    img.setAttribute('role', 'button')
    img.setAttribute('aria-haspopup', 'dialog')
    img.setAttribute('aria-label', img.alt ? `Open image: ${img.alt}` : 'Open image')
  })
}

function onPress(e: PointerEvent) {
  pressed = { x: e.clientX, y: e.clientY, touch: e.pointerType === 'touch' }
}

function skipTouchDrag(e: MouseEvent) {
  if (pressed.touch) e.preventDefault()
}

function closeOnClick(e: MouseEvent) {
  const dragged = Math.hypot(e.clientX - pressed.x, e.clientY - pressed.y) > 5
  if (!dragged) open.value = false
}

function press(e: KeyboardEvent, button: MaybeElement) {
  if (!open.value || e.defaultPrevented) return
  e.preventDefault()
  const el = unrefElement(button)
  if (el instanceof HTMLElement) el.click()
}

onMounted(() => {
  markZoomables()
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onDocumentKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onDocumentKeydown)
})

const route = useRoute()
watch(
  () => route.path,
  () => {
    open.value = false
    nextTick(markZoomables)
  },
)

onKeyStroke('ArrowRight', (e) => press(e, nextButton.value))
onKeyStroke('ArrowLeft', (e) => press(e, prevButton.value))

const backdrop = css({
  position: 'fixed',
  inset: '0',
  zIndex: '200',
  bg: 'black/80',
  backdropFilter: '[blur(12px)]',
  _open: { animation: 'overlayIn', _motionReduce: { animation: '[none]' } },
  _closed: { animation: 'overlayOut', _motionReduce: { animation: '[none]' } },
})
const positioner = css({ position: 'fixed', inset: '0', zIndex: '200' })
const content = css({
  position: 'relative',
  width: 'full',
  height: 'full',
  color: 'lope.50',
  outline: 'none',
  _open: { animation: 'overlayIn', _motionReduce: { animation: '[none]' } },
  _closed: { animation: 'overlayOut', _motionReduce: { animation: '[none]' } },
})
const viewport = css({ height: 'full' })
const track = css({ gridTemplateRows: '[minmax(0, 1fr)]', height: 'full', outline: 'none' })
const slide = css({
  display: 'grid',
  gridTemplateRows: '[minmax(0, 1fr)]',
  placeItems: 'center',
  height: 'full',
  px: { base: '4', md: '24' },
  pt: '16',
  pb: { base: '24', md: '16' },
  scrollSnapStop: 'always',
  cursor: 'zoom-out',
})
const image = css({
  maxW: 'full',
  maxH: 'full',
  objectFit: 'contain',
  rounded: 'md',
  userSelect: 'none',
})
const control = css({
  display: 'grid',
  placeItems: 'center',
  width: '11',
  height: '11',
  rounded: 'full',
  bg: 'lope.50/10',
  color: 'lope.50',
  cursor: 'pointer',
  transition: '[background 0.15s]',
  _hover: { bg: 'lope.50/20' },
  _focusVisible: { outline: '[2px solid]', outlineColor: 'lope.50', outlineOffset: '[2px]' },
  _disabled: { opacity: 0.3, cursor: 'default' },
})
const closeControl = css({ position: 'absolute', top: '4', insetEnd: '4', zIndex: '1' })
const bar = css({
  position: 'absolute',
  insetX: '0',
  bottom: '6',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '6',
  pointerEvents: 'none',
  '& > *': { pointerEvents: 'auto' },
})
const side = css({ md: { position: 'fixed', top: '[50%]', transform: 'translateY(-50%)' } })
const prevControl = css({ md: { insetStart: '6' } })
const nextControl = css({ md: { insetEnd: '6' } })
const count = css({
  minW: '12',
  textAlign: 'center',
  fontSize: 'sm',
  fontWeight: 'semibold',
  fontVariantNumeric: 'tabular-nums',
})
const flip = css({ _rtl: { transform: 'scaleX(-1)' } })
const sr = css({ srOnly: true })
</script>

<template>
  <Dialog.Root
    v-model:open="open"
    lazy-mount
    unmount-on-exit
    :final-focus-el="finalFocus"
    :initial-focus-el="initialFocus"
  >
    <Teleport to="body">
      <Dialog.Backdrop :class="backdrop" />
      <Dialog.Positioner :class="positioner">
        <Dialog.Content :class="content">
          <Dialog.Title :class="sr">Image preview</Dialog.Title>
          <Carousel.Root
            v-model:page="page"
            :slide-count="shots.length"
            allow-mouse-drag
            :translations="translations"
            :class="viewport"
          >
            <Carousel.ItemGroup
              role="group"
              aria-label="Images"
              :class="track"
              aria-live="off"
              @pointerdown="onPress"
              @mousedown.capture="skipTouchDrag"
            >
              <Carousel.Item
                v-for="(shot, i) in shots"
                :key="shot.src + i"
                :index="i"
                :class="slide"
                @click="closeOnClick"
              >
                <ark.img :src="shot.src" :alt="shot.alt" :class="image" draggable="false" />
              </Carousel.Item>
            </Carousel.ItemGroup>
            <Carousel.Context v-slot="api">
              <Carousel.Control v-if="shots.length > 1" :class="bar">
                <Carousel.PrevTrigger
                  ref="prevButton"
                  :class="[control, side, prevControl]"
                  @click.capture="step($event, api, -1)"
                >
                  <ark.span :class="['i-lucide-chevron-left', flip]" aria-hidden="true" />
                </Carousel.PrevTrigger>
                <ark.p :class="count" aria-live="polite">
                  <ark.span aria-hidden="true" dir="ltr">{{ page + 1 }} / {{ shots.length }}</ark.span>
                  <ark.span :class="sr">Image {{ page + 1 }} of {{ shots.length }}</ark.span>
                </ark.p>
                <Carousel.NextTrigger
                  ref="nextButton"
                  :class="[control, side, nextControl]"
                  @click.capture="step($event, api, 1)"
                >
                  <ark.span :class="['i-lucide-chevron-right', flip]" aria-hidden="true" />
                </Carousel.NextTrigger>
              </Carousel.Control>
            </Carousel.Context>
          </Carousel.Root>
          <Dialog.CloseTrigger ref="closeButton" :class="[control, closeControl]" aria-label="Close image preview">
            <ark.span class="i-lucide-x" aria-hidden="true" />
          </Dialog.CloseTrigger>
        </Dialog.Content>
      </Dialog.Positioner>
    </Teleport>
  </Dialog.Root>
</template>
