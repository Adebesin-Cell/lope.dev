import '@ark-ui/web/color-picker'
import { colorPicker } from 'styled-system/recipes'

const styles = colorPicker()

export function AccentPicker({ onChange }) {
  return (
    <ark-color-picker
      class={styles.root}
      role="group"
      aria-label="Accent colour"
      inline
      default-value="#7755ff"
      onvaluechange={(event) => onChange?.(event.detail.valueAsString)}
    >
      <ark-color-picker-area class={styles.area}>
        <ark-color-picker-area-background class={styles.areaBackground} />
        <ark-color-picker-area-thumb class={styles.areaThumb} />
      </ark-color-picker-area>
      <ark-color-picker-channel-slider class={styles.slider} channel="hue">
        <ark-color-picker-channel-slider-track class={styles.sliderTrack} />
        <ark-color-picker-channel-slider-thumb class={styles.sliderThumb} />
      </ark-color-picker-channel-slider>
    </ark-color-picker>
  )
}
