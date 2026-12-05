const MODULE_LOAD_FAILED = /dynamically imported module|Importing a module script failed/i

export default defineNuxtPlugin({
  name: 'chunk-reload-on-hydration',
  enforce: 'pre',
  setup(nuxtApp) {
    let hydrating = true

    const reloadIfModuleFailed = (error: unknown) => {
      const message = error instanceof Error ? error.message : String(error ?? '')
      if (hydrating && MODULE_LOAD_FAILED.test(message)) reloadNuxtApp({ persistState: true, ttl: 60_000 })
    }

    const stop = watch(useError(), reloadIfModuleFailed, { immediate: true })
    nuxtApp.hook('app:chunkError', ({ error }) => reloadIfModuleFailed(error))
    nuxtApp.hooks.hookOnce('app:suspense:resolve', () => {
      hydrating = false
      stop()
    })
  },
})
