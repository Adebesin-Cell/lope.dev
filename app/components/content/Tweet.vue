<script setup lang="ts">
import { ark } from '@ark-ui/vue/factory'
import { css } from 'styled-system/css'

const props = defineProps<{
  url: string
  name: string
  handle: string
  avatar: string
  date: string
  verified?: boolean
}>()

const X_BLUE = '[#1d9bf0]'

const card = css({
  my: '8',
  px: { base: '4', md: '5' },
  pt: '4',
  pb: '3',
  rounded: 'xl',
  borderWidth: '1px',
  borderColor: 'ink/12',
  bg: { base: '[color-mix(in srgb, {colors.ink} 5%, {colors.bg})]', _light: 'white' },
  fontSize: '[15px]',
  lineHeight: '[1.4]',
})
const head = css({ display: 'flex', alignItems: 'center', gap: '3', mb: '3' })
const avatarImg = css({ w: '12', h: '12', rounded: 'full', flexShrink: '0', m: '0!' })
const who = css({ display: 'flex', flexDir: 'column', minW: '0', flex: '1' })
const nameRow = css({ display: 'flex', alignItems: 'center', gap: '1', fontWeight: 'bold', color: 'ink', lineHeight: '[1.25]' })
const badge = css({ w: '[18px]', h: '[18px]', color: X_BLUE, flexShrink: '0' })
const handleText = css({ color: 'ink.muted', lineHeight: '[1.25]' })
const logo = css({ alignSelf: 'flex-start', color: 'ink', fontSize: 'xl', textDecoration: 'none', _hover: { opacity: '0.7' } })
const body = css({
  m: '0',
  p: '0',
  borderInlineStartWidth: '0',
  fontStyle: 'normal',
  fontWeight: 'normal',
  fontSize: '[17px]',
  lineHeight: '[1.4]',
  quotes: 'none',
  color: 'ink',
  '& p': { my: '3' },
  '& p::before, & p::after': { content: 'none' },
  '& a': { color: X_BLUE, textDecoration: 'none', _hover: { textDecoration: 'underline' } },
  '& > :first-child': { mt: '0' },
  '& > :last-child': { mb: '0' },
})
const time = css({ display: 'block', mt: '3', color: 'ink.muted', textDecoration: 'none', _hover: { textDecoration: 'underline' } })
const foot = css({
  mt: '3',
  pt: '3',
  borderTopWidth: '1px',
  borderColor: 'ink/12',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  fontWeight: 'semibold',
})
const footLink = css({ color: X_BLUE, textDecoration: 'none', _hover: { textDecoration: 'underline' } })
</script>

<template>
  <ark.figure :class="card">
    <ark.div :class="head">
      <ark.img data-no-zoom :src="props.avatar" :alt="`${props.name}'s avatar`" width="48" height="48" loading="lazy" :class="avatarImg" />
      <ark.div :class="who">
        <ark.span :class="nameRow">
          {{ props.name }}
          <svg v-if="props.verified" viewBox="0 0 22 22" :class="badge" role="img" aria-label="Verified account">
            <path
              fill="currentColor"
              d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816zM9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z"
            />
          </svg>
        </ark.span>
        <ark.span :class="handleText">@{{ props.handle }}</ark.span>
      </ark.div>
      <ark.a :href="props.url" target="_blank" rel="noopener" :class="logo" aria-label="View on X">
        <ark.span class="i-simple-icons-x" aria-hidden="true" />
      </ark.a>
    </ark.div>
    <ark.blockquote :class="body" :cite="props.url">
      <slot />
    </ark.blockquote>
    <ark.a :href="props.url" target="_blank" rel="noopener" :class="time">{{ props.date }}</ark.a>
    <ark.figcaption :class="foot">
      <ark.a :href="props.url" target="_blank" rel="noopener" :class="footLink">Read on X</ark.a>
    </ark.figcaption>
  </ark.figure>
</template>
