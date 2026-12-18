<script setup lang="ts">
import { ark } from '@ark-ui/vue/factory'
import { css } from 'styled-system/css'

const host = css({ position: 'fixed', inset: '0', zIndex: '-10', pointerEvents: 'none', _print: { display: 'none' } })

const SCALE = 200
const LENGTH = 5
const SPACING = 15
const DOT_COLOR = '136, 136, 136'

const el = ref<HTMLCanvasElement | null>(null)
const size = reactive(useWindowSize())

// ponytail: sine field stands in for simplex noise; add simplex-noise if the motion reads too regular
function field(x: number, y: number, t: number) {
  return Math.sin(x / SCALE + t) * Math.cos(y / SCALE - t * 0.7) + Math.sin((x + y) / (SCALE * 1.7) + t * 1.3) * 0.5
}

onMounted(() => {
  const canvas = el.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')!
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  let points: { x: number; y: number; opacity: number }[] = []

  function resize() {
    const dpr = window.devicePixelRatio || 1
    canvas!.style.width = `${size.width}px`
    canvas!.style.height = `${size.height}px`
    canvas!.width = size.width * dpr
    canvas!.height = size.height * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    points = []
    for (let x = -SPACING / 2; x < size.width + SPACING; x += SPACING) {
      for (let y = -SPACING / 2; y < size.height + SPACING; y += SPACING)
        points.push({ x, y, opacity: Math.random() * 0.5 + 0.5 })
    }
    if (reduceMotion) draw(0)
  }

  function draw(t: number) {
    ctx.clearRect(0, 0, size.width, size.height)
    for (const { x, y, opacity } of points) {
      const rad = field(x, y, t) * Math.PI
      const len = (field(x, y, t * 2) + 1) * LENGTH * 0.5
      ctx.fillStyle = `rgba(${DOT_COLOR}, ${(Math.abs(Math.cos(rad)) * 0.8 + 0.2) * opacity * 0.5})`
      ctx.fillRect(x + Math.cos(rad) * len - 0.5, y + Math.sin(rad) * len - 0.5, 1, 1)
    }
  }

  resize()
  watch(() => [size.width, size.height], resize)
  if (!reduceMotion) useRafFn(() => draw(Date.now() / 10000))
})
</script>

<template>
  <ark.div :class="host" aria-hidden="true">
    <canvas ref="el" />
  </ark.div>
</template>
