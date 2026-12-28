<script setup lang="ts">
import { Drawer } from '@ark-ui/vue/drawer'
import { ark } from '@ark-ui/vue/factory'
import { css, cx } from 'styled-system/css'
import { link } from 'styled-system/recipes'

const navLink = link({ tone: 'nav' })

interface NavLink {
  to: string
  label: string
  icon: string
}

interface NavIcon {
  href: string
  icon: string
  label: string
}

defineProps<{
  open: boolean
  links: NavLink[]
  icons: NavIcon[]
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const route = useRoute()

watch(
  () => route.fullPath,
  () => emit('close'),
)

const fade = css.raw({
  _open: { animation: 'overlayIn', _motionReduce: { animation: '[none]' } },
  _closed: { animation: 'overlayOut', _motionReduce: { animation: '[none]' } },
})
const backdrop = css(fade, { position: 'fixed', inset: '0', zIndex: '90', bg: 'black/60', display: { md: 'none' } })
const positioner = css({
  position: 'fixed',
  inset: '0',
  zIndex: '100',
  display: { base: 'flex', md: 'none' },
  justifyContent: 'flex-end',
})
const panel = css({
  h: 'full',
  w: '80',
  maxW: '[85vw]',
  overflowY: 'auto',
  borderStartWidth: '1px',
  borderColor: 'ink/10',
  bg: 'bg',
  display: { md: 'none' },
  _open: { animation: 'drawerIn', _motionReduce: { animation: '[none]' } },
  _closed: { animation: 'drawerOut', _motionReduce: { animation: '[none]' } },
})
const top = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  borderBottomWidth: '1px',
  borderColor: 'ink/10',
  px: '5',
  py: '4',
})
const title = css({ fontSize: 'sm', fontWeight: 'medium', color: 'ink' })
const closeButton = cx(navLink, css({ fontSize: 'xl' }))
const section = css({ px: '4', py: '5' })
const label = css({
  px: '1',
  pb: '2',
  fontSize: 'xs',
  textTransform: 'uppercase',
  letterSpacing: 'wider',
  color: 'ink.faint',
})
const list = css({ display: 'flex', flexDirection: 'column', gap: '0.5' })
const item = css({
  display: 'flex',
  alignItems: 'center',
  gap: '3',
  rounded: 'md',
  px: '2',
  py: '2.5',
  fontSize: 'sm',
  opacity: '0.7',
  transition: 'all',
  _hover: { bg: 'ink/5', opacity: '1' },
  '&.router-link-active': { opacity: '1', fontWeight: 'medium', bg: 'ink/5' },
})
const itemIcon = css({ fontSize: 'md', color: 'ink.muted' })
const external = css({ ms: 'auto', color: 'ink.faint' })
const rule = css({ mx: '4', h: '[1px]', bg: 'ink/10' })
</script>

<template>
  <Drawer.Root
    :open="open"
    swipe-direction="end"
    :ids="{ content: 'mobile-nav' }"
    lazy-mount
    unmount-on-exit
    @update:open="(next) => !next && emit('close')"
  >
    <Teleport to="body">
      <Drawer.Backdrop :class="backdrop" />
      <Drawer.Positioner :class="positioner">
        <Drawer.Content :class="panel">
          <ark.div :class="top">
            <Drawer.Title :class="title">Menu</Drawer.Title>
            <Drawer.CloseTrigger :class="closeButton" aria-label="Close menu">
              <ark.span class="i-lucide-x" aria-hidden="true" />
            </Drawer.CloseTrigger>
          </ark.div>

          <ark.div :class="section">
            <ark.p :class="label">Pages</ark.p>
            <ark.nav :class="list">
              <NuxtLink v-for="l in links" :key="l.to" :to="l.to" :class="item" @click="emit('close')">
                <ark.span :class="[l.icon, itemIcon]" aria-hidden="true" />
                <ark.span>{{ l.label }}</ark.span>
              </NuxtLink>
            </ark.nav>
          </ark.div>

          <ark.div :class="rule" />

          <ark.div :class="section">
            <ark.p :class="label">Elsewhere</ark.p>
            <ark.div :class="list">
              <ark.a
                v-for="i in icons"
                :key="i.href"
                :href="i.href"
                :aria-label="i.label"
                target="_blank"
                rel="noopener"
                :class="item"
              >
                <ark.span :class="[i.icon, itemIcon]" aria-hidden="true" />
                <ark.span>{{ i.label }}</ark.span>
                <ark.span :class="['i-lucide-arrow-up-right', external]" aria-hidden="true" />
              </ark.a>
            </ark.div>
          </ark.div>
        </Drawer.Content>
      </Drawer.Positioner>
    </Teleport>
  </Drawer.Root>
</template>
