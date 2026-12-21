<script setup lang="ts">
import { ark } from '@ark-ui/vue/factory'
import { css } from 'styled-system/css'

defineProps<{ conversation?: 'none' }>()

const colorMode = useColorMode()
const wrap = css({ display: 'flex', justifyContent: 'flex-start', my: '8', '& iframe': { colorScheme: 'normal' } })

useHead({ script: [{ src: 'https://platform.twitter.com/widgets.js', async: true, key: 'twitter-widgets' }] })

onMounted(async () => {
  await nextTick()
  ;(window as Window & { twttr?: { widgets?: { load: () => void } } }).twttr?.widgets?.load()
})
</script>

<template>
  <ark.div :class="wrap">
    <ClientOnly>
      <ark.blockquote
      class="twitter-tweet"
      :data-theme="colorMode.value === 'light' ? 'light' : 'dark'"
      :data-conversation="conversation"
    >
      <slot />
      </ark.blockquote>
    </ClientOnly>
  </ark.div>
</template>
