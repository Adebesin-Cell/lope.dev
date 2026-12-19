<script setup lang="ts">
import { ark } from '@ark-ui/vue/factory'
import { css } from 'styled-system/css'

defineProps<{ id: string; title?: string }>()

const frame = css({ display: 'block', w: 'full', aspectRatio: 'video', rounded: 'lg', border: 'none', my: '8' })
</script>

<template>
  <ark.iframe
    :class="frame"
    :src="`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`"
    :title="title ?? 'YouTube video player'"
    loading="lazy"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowfullscreen
  />
</template>
