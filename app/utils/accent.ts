import type { Color, ColorPickerElement } from '@ark-ui/web/color-picker'
import { readableOn } from './readable-on'

export function trackAccent(article: HTMLElement) {
  if (article.dataset.accentTracked !== undefined) return
  article.dataset.accentTracked = ''

  article.addEventListener(
    'valuechange',
    (event) => {
      const source = event.target as ColorPickerElement
      if (source.localName !== 'ark-color-picker') return

      const { value } = (event as CustomEvent<{ value: Color }>).detail
      const color = value.toFormat('rgba')
      article.dataset.accent = ''
      article.style.setProperty('--post-accent', color.toString('hex'))
      article.style.setProperty(
        '--post-accent-fg',
        readableOn([color.getChannelValue('red'), color.getChannelValue('green'), color.getChannelValue('blue')]),
      )

      for (const picker of article.querySelectorAll('ark-color-picker')) {
        if (picker !== source) picker.value = value.toString('hsba')
      }
    },
    { capture: true },
  )
}
