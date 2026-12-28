<script setup lang="ts">
import type { CardFormat } from '~/composables/useHighlightCard'
import { Dialog } from '@ark-ui/vue/dialog'
import { ark } from '@ark-ui/vue/factory'
import { css } from 'styled-system/css'
import { button } from 'styled-system/recipes'

const props = defineProps<{ title?: string; url?: string; date?: string }>()

const { draw } = useHighlightCard()
const track = useTrack()

const year = computed(() => (props.date ? String(new Date(props.date).getFullYear()) : undefined))

const slug = computed(
  () =>
    (props.title ?? 'highlight')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'highlight',
)

const open = ref(false)
const quote = ref('')
const format = ref<CardFormat>('x')
const copied = refAutoReset(false, 1500)
const canvasRef = ref<HTMLCanvasElement>()
const contentRef = useTemplateRef('dialogContent')
const focusContent = () => contentRef.value?.$el as HTMLElement

const BLOCKS = 'p, li, blockquote, h1, h2, h3, h4, pre'

function paragraphs(sel: Selection, scope: Element) {
  const range = sel.getRangeAt(0)
  const blocks = [...scope.querySelectorAll(BLOCKS)].filter((b) => range.intersectsNode(b) && !b.querySelector(BLOCKS))
  if (!blocks.length) return sel.toString().replace(/\s+/g, ' ').trim()
  return blocks
    .map((b) => {
      const r = document.createRange()
      r.selectNodeContents(b)
      if (r.compareBoundaryPoints(Range.START_TO_START, range) < 0) r.setStart(range.startContainer, range.startOffset)
      if (r.compareBoundaryPoints(Range.END_TO_END, range) > 0) r.setEnd(range.endContainer, range.endOffset)
      return r.toString().replace(/\s+/g, ' ').trim()
    })
    .filter(Boolean)
    .join('\n')
}

function onSelect() {
  if (open.value) return
  const sel = window.getSelection()
  const raw = sel?.toString().trim() ?? ''
  if (!sel || sel.isCollapsed || raw.length < 12) return
  const node = sel.anchorNode
  const el = node instanceof Element ? node : node?.parentElement
  const scope = el?.closest('.prose-content')
  if (!scope) return
  quote.value = paragraphs(sel, scope).slice(0, 600)
  sel.removeAllRanges()
  format.value = 'x'
  open.value = true
  track('highlight_opened', { quote: quote.value.slice(0, 200) })
}

async function download(fmt: CardFormat) {
  format.value = fmt
  track('highlight_card_downloaded', { format: fmt, quote: quote.value.slice(0, 200) })
  if (!canvasRef.value) return
  await draw(canvasRef.value, fmt, { quote: quote.value, title: props.title, url: props.url, year: year.value })
  canvasRef.value.toBlob((blob) => {
    if (!blob) return
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `${slug.value}-quote-${fmt}.png`
    a.click()
    URL.revokeObjectURL(a.href)
  }, 'image/png')
}

async function copyCard() {
  if (!canvasRef.value) return
  await draw(canvasRef.value, format.value, {
    quote: quote.value,
    title: props.title,
    url: props.url,
    year: year.value,
  })
  canvasRef.value.toBlob(async (blob) => {
    try {
      if (!blob) throw new Error('no blob')
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
    } catch {
      await navigator.clipboard.writeText(quote.value)
    }
    copied.value = true
    track('highlight_card_copied', { format: format.value, quote: quote.value.slice(0, 200) })
  }, 'image/png')
}

if (import.meta.client) {
  document.addEventListener('mouseup', onSelect)
  document.addEventListener('touchend', onSelect)
  onBeforeUnmount(() => {
    document.removeEventListener('mouseup', onSelect)
    document.removeEventListener('touchend', onSelect)
  })
}

const fade = css.raw({
  _open: { animation: 'overlayIn', _motionReduce: { animation: '[none]' } },
  _closed: { animation: 'overlayOut', _motionReduce: { animation: '[none]' } },
})
const backdrop = css(fade, {
  position: 'fixed',
  inset: '0',
  zIndex: '200',
  bg: 'black/55',
  backdropFilter: '[blur(12px)]',
})
const positioner = css({
  position: 'fixed',
  inset: '0',
  zIndex: '200',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  p: '6',
})
const content = css(fade, {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '5',
  outline: 'none',
})
const actions = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '2.5' })
const solid = button({ variant: 'solid' })
const ghost = button()
const closeButton = css({
  position: 'absolute',
  top: '5',
  insetEnd: '5',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  w: '9',
  h: '9',
  rounded: 'lg',
  color: 'ink.muted',
  transition: 'colors',
  _hover: { color: 'ink', bg: 'ink/10' },
})
const closeIcon = css({ fontSize: 'lg' })
const offscreen = css({ display: 'none' })
</script>

<template>
  <ClientOnly>
    <Dialog.Root v-model:open="open" :initial-focus-el="focusContent" lazy-mount unmount-on-exit>
      <Teleport to="body">
        <Dialog.Backdrop :class="backdrop" />
        <Dialog.Positioner :class="positioner">
          <Dialog.Content ref="dialogContent" aria-label="Share this highlight" :class="content">
            <ShareCard :quote="quote" :title="title" :url="url" :year="year" :format="format" />

            <ark.div :class="actions">
              <ark.button
                type="button"
                aria-label="Save a square card for Instagram"
                :class="format === 'ig' ? solid : ghost"
                @click="download('ig')"
              >
                <ark.span class="i-lucide-arrow-down" aria-hidden="true" /> Save for Instagram
              </ark.button>
              <ark.button
                type="button"
                aria-label="Save a wide card for X"
                :class="format === 'x' ? solid : ghost"
                @click="download('x')"
              >
                <ark.span class="i-lucide-arrow-down" aria-hidden="true" /> Save for X
              </ark.button>
              <ark.button type="button" aria-label="Copy the card to your clipboard" :class="ghost" @click="copyCard">
                <ark.span :class="copied ? 'i-lucide-check' : 'i-lucide-copy'" aria-hidden="true" />
                {{ copied ? 'Copied' : 'Copy' }}
              </ark.button>
            </ark.div>

            <Dialog.CloseTrigger aria-label="Close" title="Close (Esc)" :class="closeButton">
              <ark.span :class="['i-lucide-x', closeIcon]" aria-hidden="true" />
            </Dialog.CloseTrigger>

            <canvas ref="canvasRef" :class="offscreen" aria-hidden="true" />
          </Dialog.Content>
        </Dialog.Positioner>
      </Teleport>
    </Dialog.Root>
  </ClientOnly>
</template>
