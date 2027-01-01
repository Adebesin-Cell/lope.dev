<script setup lang="ts">
import { forgetShapes } from 'skullet'
import { Skeleton } from 'skullet/vue'
import 'skullet/styles.css'
import { css } from 'styled-system/css'
import { button } from 'styled-system/recipes'

interface Post {
  name: string
  role: string
  text: string
  tags: string[]
}

const POST: Post = {
  name: 'Ada Lovelace',
  role: 'Mathematician',
  text: 'Wrote notes on the Analytical Engine in 1843, with a step by step way for it to work out Bernoulli numbers.',
  tags: ['Maths', 'Engines'],
}
const SAMPLE: Post = {
  name: 'Grace Hopper',
  role: 'Computer scientist',
  text: 'Worked on the Harvard Mark I, then built one of the first compilers and helped shape the COBOL language.',
  tags: ['Navy', 'COBOL'],
}

const [DefineCard, ReuseCard] = createReusableTemplate<{ post: Post }>()

const byHand = ref<Post | null>(POST)
const measured = ref<Post | null>(POST)
const loading = ref(false)
const mounted = ref(true)
const moved = ref<[number, number]>()
const below = useTemplateRef<HTMLElement[]>('below')
const { start } = useTimeoutFn(arrive, 1600, { immediate: false })

const tops = () => (below.value ?? []).map((el) => el.offsetTop)

async function reload() {
  if (loading.value) return
  loading.value = true
  moved.value = undefined
  byHand.value = measured.value = null
  mounted.value = false
  await nextTick()
  forgetShapes()
  mounted.value = true
  start()
}

async function arrive() {
  const before = tops()
  byHand.value = measured.value = POST
  await nextTick()
  await new Promise(requestAnimationFrame)
  const [hand = 0, skullet = 0] = tops().map((top, i) => Math.round(Math.abs(top - before[i]!)))
  moved.value = [hand, skullet]
  loading.value = false
}

const again = css({ mt: '4', '&[aria-disabled=true]': { opacity: '0.5', cursor: 'not-allowed' } })
const SIDES = ['Made by hand', 'Skullet'] as const

const frame = css({ my: '8', p: { base: '4', md: '5' }, borderWidth: '1px', borderColor: 'ink/10', rounded: '2xl' })
const grid = css({ display: 'grid', gridTemplateColumns: { base: '1fr', md: 'repeat(2, minmax(0, 1fr))' }, gap: '5' })
const column = css({ minH: '80' })
const heading = css({
  display: 'flex',
  justifyContent: 'space-between',
  mb: '3',
  fontSize: 'sm',
  fontWeight: 'medium',
  fontVariantNumeric: 'tabular-nums',
})
const score = css({ color: 'ink.muted', fontWeight: 'normal' })
const card = css({ p: '4', rounded: 'xl', borderWidth: '1px', borderColor: 'ink/10', bg: 'bg' })
const person = css({ display: 'flex', alignItems: 'center', gap: '3', mb: '3' })
const avatar = css({
  display: 'grid',
  placeItems: 'center',
  boxSize: '10',
  flexShrink: '0',
  rounded: 'full',
  bg: 'ink/10',
  fontSize: 'sm',
  fontWeight: 'medium',
})
const name = css({ fontSize: 'sm', fontWeight: 'medium', lineHeight: 'snug' })
const role = css({ fontSize: 'sm', color: 'ink.muted', lineHeight: 'snug' })
const text = css({ fontSize: 'sm', lineHeight: 'relaxed' })
const tags = css({ display: 'flex', gap: '2', mt: '3' })
const tag = css({ px: '2', py: '0.5', rounded: 'full', bg: 'ink/8', fontSize: 'xs' })
const bone = css({ h: '3', rounded: 'sm', bg: 'ink/10' })
const stack = css({ display: 'flex', flexDirection: 'column', gap: '2' })
const next = css({ mt: '3', p: '3', rounded: 'lg', bg: 'ink/5', fontSize: 'sm', color: 'ink.muted' })
</script>

<template>
  <div :class="['not-prose', frame]">
    <div :class="grid">
      <section v-for="(side, i) in SIDES" :key="side" :class="column" :aria-label="side">
        <div :class="heading">
          {{ side }}
          <span :class="score" role="status">{{ moved ? `moved ${moved[i]}px` : loading ? 'loading' : '' }}</span>
        </div>

        <template v-if="i === 0">
          <DefineCard v-slot="{ post }">
            <article :class="card">
              <div :class="person">
                <span :class="avatar" aria-hidden="true">{{ post.name[0] }}</span>
                <div>
                  <div :class="name">{{ post.name }}</div>
                  <div :class="role">{{ post.role }}</div>
                </div>
              </div>
              <p :class="text">{{ post.text }}</p>
              <div :class="tags">
                <span v-for="item in post.tags" :key="item" :class="tag">{{ item }}</span>
              </div>
            </article>
          </DefineCard>
          <ReuseCard v-if="byHand" :post="byHand" />
          <div v-else :class="card" aria-busy="true">
            <div :class="person" aria-hidden="true">
              <span :class="avatar" />
              <div :class="stack">
                <div :class="bone" style="width: 7rem" />
                <div :class="bone" style="width: 5rem" />
              </div>
            </div>
            <div :class="stack" aria-hidden="true">
              <div :class="bone" />
              <div :class="bone" />
              <div :class="bone" style="width: 60%" />
            </div>
          </div>
        </template>

        <Skeleton v-else-if="mounted" :data="measured" :sample="SAMPLE" label="Loading the card">
          <template #default="{ data }"><ReuseCard :post="data" /></template>
        </Skeleton>

        <div ref="below" :class="next">This line sits under the card.</div>
      </section>
    </div>
    <button type="button" :class="[button({ variant: 'solid' }), again]" :aria-disabled="loading" @click="reload">
      Load it again
    </button>
  </div>
</template>
