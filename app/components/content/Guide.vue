<script setup lang="ts">
import { Dialog } from '@ark-ui/vue/dialog'

const props = defineProps<{
  title: string
  time?: string
  team?: string
  cta?: string
}>()

const meta = computed(() => [props.time, props.team].filter(Boolean).join(' · '))
const label = computed(() => props.cta ?? 'Open the build guide')

const open = ref(false)
const panel = useTemplateRef('panel')
const focusPanel = () => panel.value?.$el as HTMLElement

const route = useRoute()

onMounted(() => {
  watch(
    () => route.hash,
    (hash) => {
      if (hash.startsWith('#step-')) open.value = true
    },
    { immediate: true },
  )
})
</script>

<template>
  <section class="guide">
    <Dialog.Root v-model:open="open" :initial-focus-el="focusPanel">
      <Dialog.Trigger class="guide-trigger">
        <span class="guide-trigger-text">
          <span class="guide-trigger-label">{{ label }}</span>
          <span v-if="meta" class="guide-trigger-meta">{{ meta }}</span>
        </span>
        <span class="guide-trigger-icon" aria-hidden="true">→</span>
      </Dialog.Trigger>

      <Teleport to="body">
        <Dialog.Backdrop class="guide-backdrop" />
        <Dialog.Positioner class="guide-dialog">
          <Dialog.Content ref="panel" class="guide-panel">
            <header class="guide-head">
              <div>
                <Dialog.Title as-child>
                  <h3 class="guide-title">{{ props.title }}</h3>
                </Dialog.Title>
                <p v-if="meta" class="guide-meta">{{ meta }}</p>
              </div>
              <Dialog.CloseTrigger class="guide-close" aria-label="Close the build guide">✕</Dialog.CloseTrigger>
            </header>
            <ol class="guide-steps">
              <slot />
            </ol>
          </Dialog.Content>
        </Dialog.Positioner>
      </Teleport>
    </Dialog.Root>
  </section>
</template>

<style>
.guide {
  margin-block: 2rem;
}
.guide-trigger {
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
  padding: 0.95rem 1.1rem;
  border: 1px solid color-mix(in srgb, var(--colors-ink) 14%, transparent);
  border-radius: 10px;
  background: color-mix(in srgb, var(--colors-ink) 3%, transparent);
  text-align: start;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}
.guide-trigger:hover {
  background: color-mix(in srgb, var(--colors-ink) 7%, transparent);
  border-color: color-mix(in srgb, var(--colors-ink) 30%, transparent);
}
.guide-trigger-text {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.15rem;
}
.guide-trigger-label {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--colors-ink);
}
.guide-trigger-meta {
  font-size: 0.8rem;
  color: color-mix(in srgb, var(--colors-ink) 50%, transparent);
}
.guide-trigger-icon {
  color: color-mix(in srgb, var(--colors-ink) 45%, transparent);
}
.guide-trigger:hover .guide-trigger-icon {
  color: var(--colors-ink);
}
.guide-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgb(0 0 0 / 0.7);
  backdrop-filter: blur(6px);
}
.guide-dialog {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}
.guide-panel {
  display: flex;
  flex-direction: column;
  width: min(46rem, 100%);
  max-height: min(85vh, 100%);
  padding: 1.3rem 1.5rem 1.5rem;
  border: 1px solid color-mix(in srgb, var(--colors-ink) 12%, transparent);
  border-radius: 12px;
  background: var(--colors-bg);
  color: var(--colors-ink);
  overflow: hidden;
}
.guide-head {
  display: flex;
  align-items: start;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 0.9rem;
  border-bottom: 1px solid color-mix(in srgb, var(--colors-ink) 8%, transparent);
}
.guide-title {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.guide-meta {
  margin: 0.3rem 0 0;
  font-size: 0.8rem;
  color: color-mix(in srgb, var(--colors-ink) 50%, transparent);
}
.guide-close {
  flex: none;
  padding: 0.2rem 0.45rem;
  border-radius: 6px;
  color: color-mix(in srgb, var(--colors-ink) 50%, transparent);
  cursor: pointer;
}
.guide-close:hover {
  background: color-mix(in srgb, var(--colors-ink) 8%, transparent);
  color: var(--colors-ink);
}
.guide-steps {
  counter-reset: step;
  margin: 0;
  padding: 0 0.2rem 0 0;
  list-style: none;
  overflow-y: auto;
  overscroll-behavior: contain;
}
@media (max-width: 640px) {
  .guide-dialog {
    padding: 0;
  }
  .guide-panel {
    width: 100%;
    height: 100%;
    max-height: 100%;
    border: 0;
    border-radius: 0;
  }
}
</style>
