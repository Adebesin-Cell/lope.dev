<script setup lang="ts">
import { css } from 'styled-system/css'
import { prose } from 'styled-system/recipes'
import { ark } from '@ark-ui/vue/factory'
import { Clipboard } from '@ark-ui/vue/clipboard'
import { isScheduled } from '~~/shared/utils/published'
import { anchorRedirects } from '~~/shared/redirects'

const route = useRoute()

onMounted(() => {
  const hash = decodeURIComponent(window.location.hash.slice(1))
  const to = anchorRedirects[route.path.replace(/\/$/, '')]?.[hash]
  if (!to) return
  history.replaceState(history.state, '', `#${to}`)
  document.getElementById(to)?.scrollIntoView()
})

const { url } = useSiteConfig()
const host = url.replace(/^https?:\/\//, '').replace(/\/$/, '')

const { data: post } = await useAsyncData(`blog-${route.path}`, () => queryCollection('blog').path(route.path).first())

const hideScheduled = useRuntimeConfig().public.vercelEnv === 'production'
if (!post.value || (hideScheduled && isScheduled(post.value)))
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })

const art = useState(`post-art:${route.path}`, () =>
  post.value?.art === 'random' ? (Math.random() > 0.5 ? 'plum' : 'dots') : (post.value?.art ?? 'plum'),
)

const postUrl = computed(() => `https://${host}${route.path}`)
const shareTitle = computed(() => post.value?.title ?? '')
const canonicalUrl = computed(() => post.value?.canonical || postUrl.value)
const readingTime = computed(() => post.value?.readingTime)

useSeoMeta({
  title: () =>
    post.value?.seoTitle ??
    (post.value?.title ? `${post.value.title} — Adebesin Tolulope` : 'Blog — Adebesin Tolulope'),
  robots: () => (post.value?.draft ? 'noindex, nofollow' : undefined),
  description: () => post.value?.description ?? '',
  ogType: 'article',
  ogTitle: () => post.value?.title ?? '',
  ogDescription: () => post.value?.description ?? '',
  ogUrl: () => postUrl.value,
  articlePublishedTime: () => post.value?.date ?? '',
  articleModifiedTime: () => post.value?.updated,
  articleAuthor: ['Adebesin Tolulope'],
  twitterCard: 'summary_large_image',
  twitterTitle: () => post.value?.title ?? '',
  twitterDescription: () => post.value?.description ?? '',
  twitterCreator: '@I_am_Lope',
})

const [ogImagePath] = defineOgImage('BlogPost.takumi', {
  title: post.value?.title,
  description: post.value?.description,
  series: post.value?.series,
  part: post.value?.part,
  host,
})
const ogImage = useState(`og-image:${route.path}`, () => (ogImagePath ? `https://${host}${ogImagePath}` : undefined))

useHead(() => ({
  link: [{ rel: 'canonical', href: canonicalUrl.value }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.value?.seoTitle ?? post.value?.title,
        description: post.value?.description,
        url: postUrl.value,
        datePublished: post.value?.date,
        dateModified: post.value?.updated ?? post.value?.date,
        inLanguage: post.value?.lang ?? 'en',
        image: ogImage.value,
        author: { '@type': 'Person', name: 'Adebesin Tolulope', alternateName: 'Lope', url: `https://${host}` },
        publisher: { '@type': 'Person', name: 'Adebesin Tolulope', url: `https://${host}` },
        mainEntityOfPage: { '@type': 'WebPage', '@id': postUrl.value },
      }),
    },
  ],
}))

const profiles = [
  { network: 'x', href: 'https://x.com/I_am_Lope', label: 'Lope on X', icon: 'i-simple-icons-x' },
  {
    network: 'bluesky',
    href: 'https://bsky.app/profile/lopeadebesin.bsky.social',
    label: 'Lope on Bluesky',
    icon: 'i-simple-icons-bluesky',
  },
  {
    network: 'linkedin',
    href: 'https://www.linkedin.com/in/adebesin-tolulope/',
    label: 'Lope on LinkedIn',
    icon: 'i-simple-icons-linkedin',
  },
]
const track = useTrack()
const { markRead } = useReads()
const endEl = ref<HTMLElement>()
const MIN_READ_MS = 20000
const openedAt = import.meta.client ? Date.now() : 0
let atEnd = false
let readTimer: ReturnType<typeof setTimeout> | undefined
function finish() {
  if (!atEnd || !post.value || post.value.draft) return
  if (window.scrollY < 120 && Date.now() - openedAt < MIN_READ_MS) {
    clearTimeout(readTimer)
    readTimer = setTimeout(finish, MIN_READ_MS - (Date.now() - openedAt))
    return
  }
  if (markRead(route.path)) track('post_finished', { series: post.value.series ?? '' })
}
useIntersectionObserver(endEl, ([entry]) => {
  atEnd = !!entry?.isIntersecting
  if (atEnd) finish()
})
onBeforeUnmount(() => clearTimeout(readTimer))
const copyTranslations = { triggerLabel: (copied: boolean) => (copied ? 'Link copied' : 'Copy link to this post') }

function fmt(d?: string) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

const back = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '1.5',
  fontSize: 'sm',
  color: 'ink.muted',
  transition: 'colors',
  mb: '8',
  _hover: { color: 'ink' },
})
const header = css({ mb: '10' })
const title = css({ textStyle: 'display', mb: '3' })
const metaRow = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '4',
  flexWrap: 'wrap',
})
const meta = css({ fontSize: 'sm', color: 'ink.muted' })
const topLinks = css({ display: 'flex', alignItems: 'center', gap: '3', fontSize: 'xs', color: 'ink.muted' })
const faint = css({ color: 'ink.faint' })
const metaLink = css({ textDecoration: 'underline', _hover: { color: 'ink' } })
const mediumLink = css({ color: 'ink.faint', textDecoration: 'underline', _hover: { color: 'ink.muted' } })
const proseClass = prose()
const draftNote = css({
  mb: '8',
  px: '4',
  py: '2',
  rounded: 'md',
  borderWidth: '1px',
  borderStyle: 'dashed',
  borderColor: 'ink/20',
  fontSize: 'sm',
  color: 'ink.muted',
})
const share = css({
  mt: '14',
  pt: '6',
  borderTopWidth: '1px',
  borderColor: 'ink/10',
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '4',
  fontSize: 'sm',
  color: 'ink.muted',
})
const shareLink = css({ display: 'inline-flex', alignItems: 'center', transition: 'colors', _hover: { color: 'ink' } })
const copyRoot = css({ ms: 'auto' })
const copyButton = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '1.5',
  cursor: 'pointer',
  transition: 'colors',
  _hover: { color: 'ink' },
})
const footer = css({ mt: '8', fontSize: 'sm', color: 'ink.muted' })
const discuss = css({ color: 'ink', textDecoration: 'underline', _hover: { color: 'ink.muted' } })
</script>

<template>
  <ark.article v-if="post" class="prose-article">
    <ArtDots v-if="art === 'dots'" :key="route.path" />
    <ArtPlum v-else :key="route.path" />
    <NuxtLink to="/blog" :class="back">
      <ark.span class="i-lucide-arrow-left" aria-hidden="true" />
      Back to blog
    </NuxtLink>

    <ark.header :class="header">
      <ark.h1 :class="title">
        {{ post.title }}
      </ark.h1>
      <ark.div :class="metaRow">
        <ark.p :class="meta">
          {{ fmt(post.date) }}
          <ark.span v-if="post.duration"> · {{ post.duration }}</ark.span>
          <ark.span v-else-if="readingTime"> · {{ readingTime }}</ark.span>
          <ark.span v-if="post.updated" :class="faint">
            · Updated <time :datetime="post.updated">{{ fmt(post.updated) }}</time>
          </ark.span>
          <template v-if="post.place">
            <ark.span :class="faint"> · at </ark.span>
            <ark.a v-if="post.placeLink" :href="post.placeLink" target="_blank" rel="noopener" :class="metaLink">
              {{ post.place }}
            </ark.a>
            <ark.span v-else>{{ post.place }}</ark.span>
          </template>
          <ark.a v-if="post.canonical" :href="post.canonical" target="_blank" rel="noopener" :class="mediumLink">
            · originally on Medium
          </ark.a>
        </ark.p>
        <ark.div :class="topLinks">
          <ark.a
            v-for="p in profiles"
            :key="p.network"
            :href="p.href"
            target="_blank"
            rel="noopener"
            :aria-label="p.label"
            @click="track('profile_clicked', { network: p.network, from: 'top' })"
            :class="shareLink"
          >
            <ark.span :class="p.icon" aria-hidden="true" />
          </ark.a>
          <ark.a
            href="/feed.xml"
            aria-label="Subscribe via RSS"
            @click="track('rss_clicked', { from: 'post' })"
            :class="shareLink"
          >
            <ark.span class="i-simple-icons-rss" aria-hidden="true" />
          </ark.a>
        </ark.div>
      </ark.div>
    </ark.header>

    <ark.p v-if="post.draft" :class="draftNote"
      >This is a draft post, the content may be incomplete. Please check back later.</ark.p
    >

    <ContentRenderer :value="post" :lang="post.lang" :class="['prose-content', proseClass]" />
    <span ref="endEl" aria-hidden="true" />

    <SeriesCard v-if="post.series" :name="post.series" />

    <HighlightShare :title="shareTitle" :url="postUrl" :date="post.date" />
    <ImageZoom />

    <ark.div :class="share">
      <ark.span>Find me on</ark.span>
      <ark.a
        v-for="p in profiles"
        :key="p.network"
        :href="p.href"
        target="_blank"
        rel="noopener"
        :aria-label="p.label"
        @click="track('profile_clicked', { network: p.network, from: 'post' })"
        :class="shareLink"
      >
        <ark.span :class="p.icon" aria-hidden="true" />
      </ark.a>
      <Clipboard.Root
        :model-value="postUrl"
        :timeout="1500"
        :translations="copyTranslations"
        :class="copyRoot"
        @status-change="track('post_shared', { network: 'copy_link' })"
      >
        <Clipboard.Trigger :class="copyButton">
          <Clipboard.Indicator as-child>
            <ark.span class="i-lucide-link" aria-hidden="true" />
            <template #copied>
              <ark.span class="i-lucide-check" aria-hidden="true" />
            </template>
          </Clipboard.Indicator>
          <ark.span aria-live="polite">
            <Clipboard.Indicator as-child>
              <ark.span>Copy link to this post</ark.span>
              <template #copied>
                <ark.span>Link copied</ark.span>
              </template>
            </Clipboard.Indicator>
          </ark.span>
        </Clipboard.Trigger>
      </Clipboard.Root>
    </ark.div>

    <ark.footer v-if="post.canonical" :class="footer">
      Have thoughts on this piece?
      <ark.a :href="post.canonical" target="_blank" rel="noopener" :class="discuss">
        Join the conversation on Medium →
      </ark.a>
    </ark.footer>
  </ark.article>
</template>
