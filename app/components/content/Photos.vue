<script setup lang="ts">
import { css } from 'styled-system/css'

const grid = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: '3',
  my: '8',
  '& p': { display: 'contents' },
  '& picture': { display: 'block' },
  '& img': { m: '0', w: 'full' },
})
</script>

<template>
  <div :class="grid">
    <slot />
  </div>
</template>
