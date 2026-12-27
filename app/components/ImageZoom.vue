<script setup lang="ts">
import { ark } from '@ark-ui/vue/factory'
import { css } from 'styled-system/css'
import { unrefElement, type MaybeElement } from '@vueuse/core'

const items = ref<HTMLImageElement[]>([])
const index = ref(-1)
const opener = ref<HTMLImageElement>()
const dialog = ref<MaybeElement>()
const closeButton = ref<MaybeElement>()

const current = computed(() => items.value[index.value])
const src = computed(() => (current.value ? current.value.currentSrc || current.value.src : ''))
const alt = computed(() => current.value?.alt ?? '')
const total = computed(() => items.value.length)
const atStart = computed(() => index.value <= 0)
const atEnd = computed(() => index.value >= total.value - 1)

const reduceMotion = import.meta.client ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false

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

const isRtl = () => document.documentElement.dir === 'rtl'

function preload(at: number) {
  const img = items.value[at]
  if (img) new Image().src = img.currentSrc || img.src
}

function show(at: number) {
  index.value = at
  preload(at - 1)
  preload(at + 1)
}

function open(img: HTMLImageElement) {
  opener.value = img
  items.value = zoomables()
  show(items.value.indexOf(img))
  document.body.style.overflow = 'hidden'
  nextTick(() => unrefElement(closeButton)?.focus())
}

function close() {
  items.value = []
  index.value = -1
  document.body.style.overflow = ''
  opener.value?.focus({ preventScroll: true })
  opener.value = undefined
}

function step(by: number) {
  const next = index.value + by
  if (!current.value || next < 0 || next >= total.value) return false
  show(next)
  return true
}

function zoomableTarget(target: EventTarget | null) {
  if (target instanceof HTMLImageElement && isZoomable(target)) return target
}

function onDocumentClick(e: MouseEvent) {
  const img = zoomableTarget(e.target)
  if (img) open(img)
}

function onDocumentKeydown(e: KeyboardEvent) {
  if (e.repeat || (e.key !== 'Enter' && e.key !== ' ')) return
  const img = zoomableTarget(e.target)
  if (!img) return
  e.preventDefault()
  open(img)
}

const swipe = { x: 0, y: 0, moved: false }

function onPointerDown(e: PointerEvent) {
  if (!e.isPrimary) return
  swipe.x = e.clientX
  swipe.y = e.clientY
  swipe.moved = false
}

function onPointerUp(e: PointerEvent) {
  if (!e.isPrimary) return
  const dx = e.clientX - swipe.x
  const dy = e.clientY - swipe.y
  if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return
  swipe.moved = true
  step(dx < 0 !== isRtl() ? 1 : -1)
}

function onBackdropClick() {
  if (swipe.moved) {
    swipe.moved = false
    return
  }
  close()
}

function trapFocus(e: KeyboardEvent) {
  const focusables = unrefElement(dialog)?.querySelectorAll<HTMLElement>('button')
  if (!focusables?.length) return
  const first = focusables[0]
  const last = focusables[focusables.length - 1]
  if (e.shiftKey && document.activeElement === first) {
    last?.focus()
    e.preventDefault()
  } else if (!e.shiftKey && document.activeElement === last) {
    first?.focus()
    e.preventDefault()
  }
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

onMounted(() => {
  markZoomables()
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onDocumentKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onDocumentKeydown)
  document.body.style.overflow = ''
})

const route = useRoute()
watch(
  () => route.path,
  () => {
    if (current.value) close()
    nextTick(markZoomables)
  },
)

onKeyStroke('ArrowRight', (e) => {
  if (step(isRtl() ? -1 : 1)) e.preventDefault()
})

onKeyStroke('ArrowLeft', (e) => {
  if (step(isRtl() ? 1 : -1)) e.preventDefault()
})

onKeyStroke('Escape', (e) => {
  if (!current.value) return
  close()
  e.preventDefault()
})

const enterActive = reduceMotion
  ? ''
  : css({ transitionProperty: 'all', transitionDuration: 'normal', transitionTimingFunction: 'out' })
const leaveActive = reduceMotion
  ? ''
  : css({ transitionProperty: 'all', transitionDuration: 'fast', transitionTimingFunction: 'in' })
const fadeFrom = reduceMotion ? '' : css({ opacity: '0', transform: 'scale(0.95)' })
const fadeTo = reduceMotion ? '' : css({ opacity: '1', transform: 'scale(1)' })

const overlay = css({
  position: 'fixed',
  inset: '0',
  zIndex: '200',
  display: 'grid',
  gridTemplateRows: '[1fr auto]',
  placeItems: 'center',
  gap: '4',
  bg: 'black/80',
  color: 'lope.50',
  p: { base: '4', md: '6' },
  pt: '16',
  backdropFilter: '[blur(12px)]',
  touchAction: 'pan-y pinch-zoom',
  cursor: 'zoom-out',
  _focus: { outline: 'none' },
})
const image = css({
  maxH: '[calc(100dvh - 10rem)]',
  maxW: { base: '[calc(100vw - 2rem)]', md: '[calc(100vw - 10rem)]' },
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
  '&[aria-disabled=true]': { opacity: 0.3, cursor: 'default' },
})
const closeControl = css({ position: 'absolute', top: '4', insetEnd: '4' })
const side = css({ md: { position: 'absolute', top: '[50%]', transform: 'translateY(-50%)' } })
const prevControl = css({ md: { insetStart: '6' } })
const nextControl = css({ md: { insetEnd: '6' } })
const footer = css({ display: 'flex', alignItems: 'center', gap: '6', cursor: 'auto' })
const count = css({
  minW: '12',
  textAlign: 'center',
  fontSize: 'sm',
  fontWeight: 'semibold',
  fontVariantNumeric: 'tabular-nums',
})
const sr = css({ srOnly: true })
const flip = css({ _rtl: { transform: 'scaleX(-1)' } })
</script>

<template>
  <Teleport to="body">
    <Transition
      :enter-active-class="enterActive"
      :enter-from-class="fadeFrom"
      :enter-to-class="fadeTo"
      :leave-active-class="leaveActive"
      :leave-from-class="fadeTo"
      :leave-to-class="fadeFrom"
    >
      <ark.div
        v-if="current"
        ref="dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Image preview"
        tabindex="-1"
        :class="overlay"
        @click="onBackdropClick"
        @pointerdown="onPointerDown"
        @pointerup="onPointerUp"
        @keydown.tab="trapFocus"
      >
        <ark.img :src="src" :alt="alt" :class="image" draggable="false" />
        <ark.button
          ref="closeButton"
          type="button"
          :class="[control, closeControl]"
          aria-label="Close image preview"
          @click.stop="close"
        >
          <ark.span class="i-lucide-x" aria-hidden="true" />
        </ark.button>
        <ark.div v-if="total > 1" :class="footer" @click.stop>
          <ark.button
            type="button"
            :class="[control, side, prevControl]"
            aria-label="Previous image"
            :aria-disabled="atStart"
            @click="step(-1)"
          >
            <ark.span :class="['i-lucide-chevron-left', flip]" aria-hidden="true" />
          </ark.button>
          <ark.p :class="count" aria-live="polite">
            <ark.span aria-hidden="true" dir="ltr">{{ index + 1 }} / {{ total }}</ark.span>
            <ark.span :class="sr">Image {{ index + 1 }} of {{ total }}</ark.span>
          </ark.p>
          <ark.button
            type="button"
            :class="[control, side, nextControl]"
            aria-label="Next image"
            :aria-disabled="atEnd"
            @click="step(1)"
          >
            <ark.span :class="['i-lucide-chevron-right', flip]" aria-hidden="true" />
          </ark.button>
        </ark.div>
      </ark.div>
    </Transition>
  </Teleport>
</template>
