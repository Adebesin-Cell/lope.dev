import type { UseCarouselReturn } from '@ark-ui/vue/carousel'

export function useCarouselStep() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  function step(e: Event, api: UseCarouselReturn['value'], by: 1 | -1) {
    if (!reducedMotion.value) return
    e.preventDefault()
    if (by === 1) api.scrollNext(true)
    else api.scrollPrev(true)
  }

  return { reducedMotion, step }
}
