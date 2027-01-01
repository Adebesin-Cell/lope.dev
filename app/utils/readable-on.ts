type Rgb = [red: number, green: number, blue: number]

function luminance(rgb: Rgb) {
  const [r, g, b] = rgb.map((channel) => {
    const c = channel / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }) as Rgb
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const WHITE_TEXT_MAX = Math.sqrt(1.05 * 0.05) - 0.05

export const readableOn = (rgb: Rgb) => (luminance(rgb) > WHITE_TEXT_MAX ? '#000' : '#fff')

export function contrastOn(rgb: Rgb) {
  const l = luminance(rgb)
  return l > WHITE_TEXT_MAX ? (l + 0.05) / 0.05 : 1.05 / (l + 0.05)
}
