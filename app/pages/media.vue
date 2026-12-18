<script setup lang="ts">
import { ark } from '@ark-ui/vue/factory'
import { css } from 'styled-system/css'
import { media, type MediaRecord, type MediaType } from '~~/shared/data/media'

usePageSeo({
  title: 'Media — Adebesin Tolulope',
  description: 'Anime, books, films, series, games and songs Adebesin Tolulope enjoyed.',
})

const { data: music } = await useFetch('/api/spotify')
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
  song: media.song,
}))
const hasMusic = computed(
  () => !!music.value && Object.values(music.value).some((r) => r.tracks.length || r.artists.length),
)
const types = computed(() =>
  (Object.keys(lists.value) as MediaType[]).filter((t) => lists.value[t].length || (t === 'song' && hasMusic.value)),
)
const route = useRoute()
const type = computed(() => {
  const q = route.query.type as MediaType
  return types.value.includes(q) ? q : types.value[0]
})

const ranges = [
  { key: 'lately', label: 'Last 4 weeks' },
  { key: 'months', label: 'Last 6 months' },
  { key: 'always', label: 'All time' },
] as const
const kinds = [
  { key: 'tracks', label: 'Top tracks' },
  { key: 'artists', label: 'Top artists' },
] as const
type Range = (typeof ranges)[number]['key']
type Kind = (typeof kinds)[number]['key']
const range = computed<Range>(() => ranges.find((r) => r.key === route.query.range)?.key ?? 'lately')
const kind = computed<Kind>(() => kinds.find((k) => k.key === route.query.of)?.key ?? 'tracks')
const isMusic = computed(() => type.value === 'song' && hasMusic.value)
const rows = computed(() => {
  if (!type.value) return []
  if (isMusic.value && music.value) {
    return music.value[range.value][kind.value]
  }
  return lists.value[type.value]
})
const musicQuery = (q: { range?: Range; of?: Kind }) => ({
  query: { type: 'song', range: q.range ?? range.value, of: q.of ?? kind.value },
})

const title = css({ textStyle: 'display', color: 'ink', mb: '8' })
const intro = css({ color: 'ink.muted', lineHeight: '[2rem]', '& > * + *': { mt: '4' } })
const tabs = css({ display: 'flex', flexWrap: 'wrap', gap: '3', mt: '10', mb: '8', fontFamily: 'mono', fontSize: 'lg' })
const tab = css({ px: '2', py: '0.5', color: 'ink.faint', transition: 'colors', _hover: { color: 'ink' } })
const activeTab = css({ px: '2', py: '0.5', bg: 'ink', color: 'bg' })
const table = css({ w: 'full', fontFamily: 'mono', fontSize: 'md', color: 'ink.muted', borderCollapse: 'collapse' })
const cell = css({ py: '3', borderBottomWidth: '1px', borderColor: 'ink/10', verticalAlign: 'middle' })
const name = css({ fontWeight: 'normal', textAlign: 'start', pr: '4' })
const muted = css({ textAlign: 'end' })
const note = css({
  display: 'inline-block',
  ml: '2',
  px: '1.5',
  rounded: 'sm',
  borderWidth: '1px',
  borderColor: 'ink/15',
  color: 'ink.faint',
  fontSize: 'xs',
  verticalAlign: 'middle',
})
const filters = css({ display: 'flex', flexWrap: 'wrap', gap: '3', mt: '-2', mb: '6', fontSize: 'sm' })
const filterGroup = css({
  display: 'inline-flex',
  p: '1',
  gap: '1',
  rounded: 'full',
  borderWidth: '1px',
  borderColor: 'ink/15',
})
const filterBase = { px: '3', py: '1', rounded: 'full', transition: 'colors' } as const
const filter = css(filterBase, { color: 'ink.faint', _hover: { color: 'ink' } })
const activeFilter = css(filterBase, { bg: 'ink/10', color: 'ink' })
const list = css({ listStyle: 'none', p: '0', m: '0' })
const item = css({ borderBottomWidth: '1px', borderColor: 'ink/10' })
const itemInner = css({
  display: 'grid',
  gridTemplateColumns: '[2rem 2.75rem 1fr]',
  alignItems: 'center',
  columnGap: '3',
  py: '2.5',
  color: 'ink',
  transition: 'colors',
  _hover: { '& [data-title]': { color: 'ink.muted' } },
})
const rank = css({ fontFamily: 'mono', fontSize: 'xs', color: 'ink.faint', fontVariantNumeric: 'tabular-nums' })
const coverBase = { w: '11', h: '11', objectFit: 'cover', bg: 'ink/10' } as const
const cover = css(coverBase, { rounded: 'md' })
const coverRound = css(coverBase, { rounded: 'full' })
const text = css({ display: 'flex', flexDirection: 'column', minW: '0', gap: '0.5' })
const trackTitle = css({ fontWeight: 'medium', truncate: true, transition: 'colors' })
const trackArtist = css({ fontSize: 'sm', color: 'ink.faint', truncate: true })
const srOnly = css({ srOnly: true })
const footnote = css({ mt: '10', color: 'ink.faint', fontSize: 'sm' })
</script>

<template>
  <ark.div>
    <ark.h1 :class="title">Media</ark.h1>
    <ark.div :class="intro">
      <ark.p>
        Things I've watched, read, played and listened to. I only started keeping track recently, so these lists are a
        lot shorter than the real thing.
      </ark.p>
      <ark.p>
        I've been watching anime for about six years and I've seen far more than what's here, so I add them as I
        remember. Same with series and games. It's an ongoing list.
      </ark.p>
      <ark.p>The songs are the honest part. They come straight from my Spotify, which I've used for years.</ark.p>
    </ark.div>
    <template v-if="type">
      <ark.nav aria-label="Media type" :class="tabs">
        <NuxtLink
          v-for="t in types"
          :key="t"
          :to="{ query: { type: t } }"
          :aria-current="type === t ? 'page' : 'false'"
          :class="type === t ? activeTab : tab"
        >
          {{ t }}
        </NuxtLink>
      </ark.nav>
      <ark.div v-if="isMusic" :class="filters">
        <ark.nav aria-label="Tracks or artists" :class="filterGroup">
          <NuxtLink
            v-for="k in kinds"
            :key="k.key"
            :to="musicQuery({ of: k.key })"
            :aria-current="kind === k.key ? 'page' : 'false'"
            :class="kind === k.key ? activeFilter : filter"
          >
            {{ k.label }}
          </NuxtLink>
        </ark.nav>
        <ark.nav aria-label="Time range" :class="filterGroup">
          <NuxtLink
            v-for="r in ranges"
            :key="r.key"
            :to="musicQuery({ range: r.key })"
            :aria-current="range === r.key ? 'page' : 'false'"
            :class="range === r.key ? activeFilter : filter"
          >
            {{ r.label }}
          </NuxtLink>
        </ark.nav>
      </ark.div>
      <ark.ol v-if="isMusic" :class="list">
        <ark.li v-for="(m, i) in rows" :key="m.url ?? `${m.name}-${i}`" :class="item">
          <component
            :is="m.url ? ark.a : ark.div"
            :href="m.url"
            :target="m.url ? '_blank' : undefined"
            :rel="m.url ? 'noopener' : undefined"
            :class="itemInner"
          >
            <ark.span :class="rank" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</ark.span>
            <ark.img
              v-if="m.image"
              :src="m.image"
              alt=""
              width="44"
              height="44"
              loading="lazy"
              :class="kind === 'artists' ? coverRound : cover"
            />
            <ark.span v-else aria-hidden="true" :class="kind === 'artists' ? coverRound : cover" />
            <ark.span :class="text">
              <ark.span data-title :class="trackTitle">{{ m.name }}</ark.span>
              <ark.span v-if="m.creator" :class="trackArtist">{{ m.creator }}</ark.span>
              <ark.span v-if="m.url" :class="srOnly">(opens Spotify)</ark.span>
            </ark.span>
          </component>
        </ark.li>
      </ark.ol>
      <ark.table v-else :class="table">
        <ark.tbody>
          <ark.tr v-for="m in rows" :key="`${m.name}-${m.creator}`">
            <ark.th scope="row" :class="[cell, name]">
              {{ m.name }}
              <ark.span v-if="m.note" :class="note">{{ m.note }}</ark.span>
            </ark.th>
            <ark.td :class="[cell, muted]">{{ m.creator }}</ark.td>
          </ark.tr>
        </ark.tbody>
      </ark.table>
      <ark.p v-if="!rows.length" :class="footnote">Nothing here yet.</ark.p>
      <ark.p :class="footnote">Ones I enjoyed. Not exhaustive, and not necessarily recommendations.</ark.p>
    </template>
    <ark.p v-else :class="footnote">Nothing here yet.</ark.p>
  </ark.div>
</template>
