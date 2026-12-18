<script setup lang="ts">
import { ark } from '@ark-ui/vue/factory'
import { css } from 'styled-system/css'
import { media, type MediaRecord, type MediaType } from '~~/shared/data/media'

usePageSeo({
  title: 'Media — Adebesin Tolulope',
  description: 'Anime, books, films, series, games and songs Adebesin Tolulope enjoyed.',
})

const { data: topTracks } = await useFetch('/api/spotify', { default: () => [] })
const { data: watched } = await useFetch('/api/trakt', { default: () => ({ anime: [], series: [], movie: [] }) })

function merge(own: MediaRecord[], fetched: MediaRecord[]) {
  const seen = new Set(own.map((m) => m.name.toLowerCase()))
  return [...own, ...fetched.filter((m) => !seen.has(m.name.toLowerCase()))]
}

const lists = computed(() => ({
  ...media,
  anime: merge(media.anime, watched.value.anime),
  series: merge(media.series, watched.value.series),
  movie: merge(media.movie, watched.value.movie),
  song: merge(media.song, topTracks.value),
}))
const types = computed(() => (Object.keys(lists.value) as MediaType[]).filter((t) => lists.value[t].length))
const route = useRoute()
const type = computed(() => {
  const q = route.query.type as MediaType
  return types.value.includes(q) ? q : types.value[0]
})

const title = css({ textStyle: 'display', color: 'ink', mb: '8' })
const tabs = css({ display: 'flex', flexWrap: 'wrap', gap: '2', mb: '6', fontFamily: 'mono', fontSize: 'sm' })
const tab = css({ px: '2', color: 'ink.faint', transition: 'colors', _hover: { color: 'ink' } })
const activeTab = css({ px: '2', bg: 'ink', color: 'bg' })
const table = css({ w: 'full', fontFamily: 'mono', fontSize: 'sm', borderCollapse: 'collapse' })
const cell = css({ py: '1.5', pr: '4', borderBottomWidth: '1px', borderColor: 'ink/10', verticalAlign: 'top' })
const name = css({ fontWeight: 'normal', textAlign: 'start' })
const muted = css({ color: 'ink.faint', textAlign: 'end' })
const note = css({ color: 'ink.faint', hideBelow: 'sm' })
const footnote = css({ mt: '10', color: 'ink.faint', fontSize: 'sm' })
</script>

<template>
  <ark.div>
    <ark.h1 :class="title">Media</ark.h1>
    <template v-if="type">
      <ark.nav aria-label="Media type" :class="tabs">
        <NuxtLink
          v-for="t in types"
          :key="t"
          :to="{ query: { type: t } }"
          :aria-current="type === t ? 'page' : undefined"
          :class="type === t ? activeTab : tab"
        >
          {{ t }}
        </NuxtLink>
      </ark.nav>
      <ark.table :class="table">
        <ark.tbody>
          <ark.tr v-for="m in lists[type]" :key="`${m.name}-${m.creator}`">
            <ark.th scope="row" :class="[cell, name]">{{ m.name }}</ark.th>
            <ark.td :class="[cell, muted]">{{ m.creator }}</ark.td>
            <ark.td :class="[cell, note]">{{ m.note }}</ark.td>
          </ark.tr>
        </ark.tbody>
      </ark.table>
      <ark.p :class="footnote">Ones I enjoyed. Not exhaustive, and not necessarily recommendations.</ark.p>
    </template>
    <ark.p v-else :class="footnote">Nothing here yet.</ark.p>
  </ark.div>
</template>
