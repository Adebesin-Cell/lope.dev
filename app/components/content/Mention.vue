<script setup lang="ts">
import { css } from 'styled-system/css'

const props = defineProps<{
  handle: string
  name?: string
  href?: string
}>()

const label = computed(() => props.name ?? props.handle)
const upper = css({ textTransform: 'uppercase' })
</script>

<template>
  <a
    :href="href ?? `https://github.com/${handle}`"
    target="_blank"
    rel="noopener"
    class="mention"
  >
    <img
      :src="`https://github.com/${handle}.png?size=48`"
      :alt="handle"
      loading="lazy"
      class="mention-avatar"
    >
    <span :class="!name && upper">{{ label }}</span>
  </a>
</template>

<style scoped>
.mention {
  display: inline-flex;
  align-items: center;
  gap: 0.35em;
  vertical-align: middle;
  padding: 0 0.55em 0 0;
  margin: 0 0.1em;
  border-radius: 999px;
  font-size: 0.85em;
  line-height: 1;
  white-space: nowrap;
  text-decoration: none !important;
  background: color-mix(in srgb, var(--colors-ink) 10%, transparent);
  color: var(--colors-ink) !important;
  transition: background-color 0.2s, color 0.2s;
}
.mention:hover {
  background: color-mix(in srgb, var(--colors-ink) 16%, transparent);
}
.mention-avatar {
  height: 1.5em;
  width: 1.5em;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--colors-ink) 20%, transparent);
  margin: 0 !important;
  display: inline-block;
  vertical-align: middle;
}
</style>
