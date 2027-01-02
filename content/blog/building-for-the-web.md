---
title: Building for the web
description: "A first taste of Ark UI's new web components. One color picker, styled once with Panda CSS, used in plain HTML, React and Vue, recolouring the page it sits on."
seoTitle: "Building for the web: one design system in HTML, React and Vue with Ark UI web components and Panda CSS"
date: 2027-01-02
---

::subtitle
One color picker. Plain HTML, React and Vue.
::

::accent-board
::

*Drag the colour, then switch tabs. It's the same picker in all three. The board is based on [Color picker for graphic editor](https://dribbble.com/shots/18753972-Color-picker-for-graphic-editor) by [Egor Kosmachev](https://dribbble.com/kosmachev).*

FYI, all the demos in this post are made with web components 😄

Happy New Year! 🎉

I took my time with this one. It's a new year, and I wanted to think properly about what I'd write about in it. I'll be writing a lot this year, and mixing things up more: Panda, Chakra, Ark, Zag, and what happens when you use them together.

So I'm starting with one that has a bit of everything.

I spent most of last year on [Ark UI v6](/blog/2026-wrapped). [Ark](https://ark-ui.com) gives you how a component behaves, like the keyboard support, the focus and the accessibility, and leaves how it looks to you. That second part is where [Panda](https://panda-css.com) comes in.

Until now, you used Ark through a framework: React, Vue, Solid or Svelte. We recently put out [an early release of v6](https://github.com/chakra-ui/ark/discussions/3997#discussioncomment-20802831), and it comes with something new: web components. The same behaviour, as HTML elements you can use on any page.

I think that's really cool if you're [building a design system](/blog/ship-a-design-system). You can build it once, then use it in React, in Vue, or in a plain HTML file, and it still looks and feels like the same product.

So here's a first taste. We'll take a color picker, style it once with Panda, and put it in all three. Then we'll use it to change the colour of this page.

Let's build for the web.

## Try it first

Drag the colour around. The poster, the switch, the button and even the links in this post all follow it.

::accent-demo
```html
<ark-color-picker class="color-picker__root" role="group" aria-label="Accent colour" inline default-value="#7755ff">
  <ark-color-picker-label class="color-picker__label">Accent colour</ark-color-picker-label>

  <ark-color-picker-area class="color-picker__area">
    <ark-color-picker-area-background class="color-picker__areaBackground"></ark-color-picker-area-background>
    <ark-color-picker-area-thumb class="color-picker__areaThumb"></ark-color-picker-area-thumb>
  </ark-color-picker-area>

  <ark-color-picker-channel-slider class="color-picker__slider" channel="hue">
    <ark-color-picker-channel-slider-track class="color-picker__sliderTrack"></ark-color-picker-channel-slider-track>
    <ark-color-picker-channel-slider-thumb class="color-picker__sliderThumb"></ark-color-picker-channel-slider-thumb>
  </ark-color-picker-channel-slider>

  <ark-color-picker-control class="color-picker__control">
    <label class="color-picker__field">
      <ark-color-picker-value-swatch class="color-picker__valueSwatch"></ark-color-picker-value-swatch>
      Hex
      <ark-color-picker-channel-input channel="hex"><input class="color-picker__input" /></ark-color-picker-channel-input>
    </label>
    <label class="color-picker__field">
      R
      <ark-color-picker-channel-input channel="red"><input class="color-picker__input" /></ark-color-picker-channel-input>
    </label>
    <label class="color-picker__field">
      G
      <ark-color-picker-channel-input channel="green"><input class="color-picker__input" /></ark-color-picker-channel-input>
    </label>
    <label class="color-picker__field">
      B
      <ark-color-picker-channel-input channel="blue"><input class="color-picker__input" /></ark-color-picker-channel-input>
    </label>
  </ark-color-picker-control>

  <ark-color-picker-swatch-group class="color-picker__swatchGroup">
    <ark-color-picker-swatch-trigger value="#ff6b4a">
      <button class="color-picker__swatchTrigger"><ark-color-picker-swatch class="color-picker__swatch"></ark-color-picker-swatch></button>
    </ark-color-picker-swatch-trigger>
    <ark-color-picker-swatch-trigger value="#ff9457">
      <button class="color-picker__swatchTrigger"><ark-color-picker-swatch class="color-picker__swatch"></ark-color-picker-swatch></button>
    </ark-color-picker-swatch-trigger>
    <ark-color-picker-swatch-trigger value="#ffb84d">
      <button class="color-picker__swatchTrigger"><ark-color-picker-swatch class="color-picker__swatch"></ark-color-picker-swatch></button>
    </ark-color-picker-swatch-trigger>
    <ark-color-picker-swatch-trigger value="#f6e458">
      <button class="color-picker__swatchTrigger"><ark-color-picker-swatch class="color-picker__swatch"></ark-color-picker-swatch></button>
    </ark-color-picker-swatch-trigger>
    <ark-color-picker-swatch-trigger value="#3ecf8e">
      <button class="color-picker__swatchTrigger"><ark-color-picker-swatch class="color-picker__swatch"></ark-color-picker-swatch></button>
    </ark-color-picker-swatch-trigger>
    <ark-color-picker-swatch-trigger value="#2a9d78">
      <button class="color-picker__swatchTrigger"><ark-color-picker-swatch class="color-picker__swatch"></ark-color-picker-swatch></button>
    </ark-color-picker-swatch-trigger>
    <ark-color-picker-swatch-trigger value="#38bdf8">
      <button class="color-picker__swatchTrigger"><ark-color-picker-swatch class="color-picker__swatch"></ark-color-picker-swatch></button>
    </ark-color-picker-swatch-trigger>
    <ark-color-picker-swatch-trigger value="#3b82f6">
      <button class="color-picker__swatchTrigger"><ark-color-picker-swatch class="color-picker__swatch"></ark-color-picker-swatch></button>
    </ark-color-picker-swatch-trigger>
    <ark-color-picker-swatch-trigger value="#7755ff">
      <button class="color-picker__swatchTrigger"><ark-color-picker-swatch class="color-picker__swatch"></ark-color-picker-swatch></button>
    </ark-color-picker-swatch-trigger>
    <ark-color-picker-swatch-trigger value="#b25cf5">
      <button class="color-picker__swatchTrigger"><ark-color-picker-swatch class="color-picker__swatch"></ark-color-picker-swatch></button>
    </ark-color-picker-swatch-trigger>
    <ark-color-picker-swatch-trigger value="#ff7ab8">
      <button class="color-picker__swatchTrigger"><ark-color-picker-swatch class="color-picker__swatch"></ark-color-picker-swatch></button>
    </ark-color-picker-swatch-trigger>
    <ark-color-picker-swatch-trigger value="#f43f5e">
      <button class="color-picker__swatchTrigger"><ark-color-picker-swatch class="color-picker__swatch"></ark-color-picker-swatch></button>
    </ark-color-picker-swatch-trigger>
    <ark-color-picker-swatch-trigger value="#8a5a3b">
      <button class="color-picker__swatchTrigger"><ark-color-picker-swatch class="color-picker__swatch"></ark-color-picker-swatch></button>
    </ark-color-picker-swatch-trigger>
    <ark-color-picker-swatch-trigger value="#62636f">
      <button class="color-picker__swatchTrigger"><ark-color-picker-swatch class="color-picker__swatch"></ark-color-picker-swatch></button>
    </ark-color-picker-swatch-trigger>
    <ark-color-picker-swatch-trigger value="#24242e">
      <button class="color-picker__swatchTrigger"><ark-color-picker-swatch class="color-picker__swatch"></ark-color-picker-swatch></button>
    </ark-color-picker-swatch-trigger>
    <ark-color-picker-swatch-trigger value="#ffffff">
      <button class="color-picker__swatchTrigger"><ark-color-picker-swatch class="color-picker__swatch"></ark-color-picker-swatch></button>
    </ark-color-picker-swatch-trigger>
  </ark-color-picker-swatch-group>
</ark-color-picker>
```
::

*The design is based on [Color Picker UI](https://dribbble.com/shots/27993432-Challenge-060-Color-Picker-UI-Daily-UI) by Kuldeep Goswami.*

That isn't a Vue component, even though this site is [built with Nuxt](/blog/practice-what-you-maintain). Open "See the HTML" under it. That code is what's running.

You can also leave the mouse alone. Tab into the colour area and use the arrow keys. I didn't write any code for that, Ark did.

Browsers already have `<input type="color">`, but you can't style the picker it opens. That's usually why a design system ends up with its own.

## It's HTML

Here's a smaller one, with only the hue slider. Save it as an `.html` file and open it, there's nothing to install:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@ark-ui/web@6.0.0-next.1/dist/cdn/color-picker.js"></script>

<style>
  ark-color-picker-channel-slider { width: 240px; height: 12px; margin: 40px; }
  ark-color-picker-channel-slider-track { height: 100%; border-radius: 99px; }
  ark-color-picker-channel-slider-thumb {
    width: 16px;
    height: 16px;
    border: 2px solid white;
    border-radius: 99px;
    box-shadow: 0 0 0 1px gray;
    transform: translate(-50%, -50%);
  }
</style>

<ark-color-picker inline default-value="#7755ff">
  <ark-color-picker-channel-slider channel="hue">
    <ark-color-picker-channel-slider-track></ark-color-picker-channel-slider-track>
    <ark-color-picker-channel-slider-thumb></ark-color-picker-channel-slider-thumb>
  </ark-color-picker-channel-slider>
</ark-color-picker>
```

The `<style>` is only there so you can see it. Ark doesn't come with any looks of its own.

If you've used Ark before, you already know the parts. `ColorPicker.ChannelSlider` in React is `ark-color-picker-channel-slider` here. In v6, they share the same [Zag](https://zagjs.com) machine underneath, which is the part that knows what a drag or an arrow key should do.

Loading the file registers the elements with the browser. Until then they're just tags it doesn't recognise, so your server can send them as normal HTML and they come alive when the script loads.

## Style it once

Ark's elements don't use shadow DOM. With shadow DOM, a component keeps its markup in its own little tree, and the styles on your page can't reach inside it. Ark's parts sit in the page like any other element, so a class can reach them.

And a class is what Panda gives you. This picker is one [slot recipe](/blog/every-style-is-an-atom#where-atoms-stop):

```ts
import { defineSlotRecipe } from '@pandacss/dev'

const thumb = {
  boxSize: '4',
  rounded: 'full',
  borderWidth: '2px',
  borderColor: 'white',
  transform: 'translate(-50%, -50%)',
}

export const colorPicker = defineSlotRecipe({
  className: 'color-picker',
  slots: ['root', 'area', 'areaBackground', 'areaThumb', 'slider', 'sliderTrack', 'sliderThumb'],
  base: {
    root: { display: 'flex!', flexDirection: 'column', gap: '3' },
    area: { position: 'relative', h: '40' },
    areaBackground: { h: 'full' },
    areaThumb: thumb,
    slider: { position: 'relative', h: '3' },
    sliderTrack: { h: 'full', rounded: 'full' },
    sliderThumb: thumb,
  },
})
```

I've cut it down here, the real one has 15 slots. Each slot becomes a class you can read, like `color-picker__root` and `color-picker__slider`. That's why I picked a recipe from the config over `css()`: you can type those names by hand in an HTML file.

There are two catches. The first is that Panda only writes the CSS it can see you using, and [it finds that by reading your source](/blog/panda-never-runs-your-code). It isn't reading my HTML file, so when I add the recipe to my config, I also tell Panda to keep it:

```ts
export default defineConfig({
  theme: {
    extend: { slotRecipes: { colorPicker } },
  },
  staticCss: {
    recipes: { colorPicker: ['*'] },
  },
})
```

Without `staticCss`, the classes are on the page and there's [no CSS for them](/blog/know-what-your-css-actually-uses#why-is-my-panda-css-style-missing).

The second is the `!` in `display: 'flex!'`. My first version didn't have it, and the swatches stacked on top of each other. Ark gives each element a default `display`, and it keeps the specificity at zero so your styles can win. But that default isn't inside a CSS layer, and everything Panda writes is. CSS outside a layer beats CSS inside one, no matter how specific it is. The `!` makes it `!important`, which puts Panda back in front. You only need it for `display`. Keep it to parts that are always visible, though. If you've turned off Panda's reset, it also beats the rule Ark uses to hide things, so on something like a dialog, a closed part could stay on screen. I'm working on [a fix in Ark](https://github.com/chakra-ui/ark/pull/4460), so you won't need this workaround.

## Use it in React

The same tags work in React 19. This time the class names come from the recipe:

```jsx
import '@ark-ui/web/color-picker'
import { colorPicker } from '../styled-system/recipes'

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
```

On TypeScript, you'll have to declare the `ark-` tags yourself for now, because the package doesn't ship JSX types.

## Use it in Vue

Vue needs one line of config first, so it knows `ark-` tags aren't Vue components:

```ts
vue({
  template: {
    compilerOptions: { isCustomElement: (tag) => tag.startsWith('ark-') },
  },
})
```

Then it's the same markup again:

```vue
<script setup>
import '@ark-ui/web/color-picker'
import { colorPicker } from '../styled-system/recipes'

const styles = colorPicker()
const emit = defineEmits(['change'])
</script>

<template>
  <ark-color-picker
    :class="styles.root"
    role="group"
    aria-label="Accent colour"
    inline
    default-value="#7755ff"
    @valuechange="emit('change', $event.detail.valueAsString)"
  >
    <ark-color-picker-area :class="styles.area">
      <ark-color-picker-area-background :class="styles.areaBackground" />
      <ark-color-picker-area-thumb :class="styles.areaThumb" />
    </ark-color-picker-area>
    <ark-color-picker-channel-slider :class="styles.slider" channel="hue">
      <ark-color-picker-channel-slider-track :class="styles.sliderTrack" />
      <ark-color-picker-channel-slider-thumb :class="styles.sliderThumb" />
    </ark-color-picker-channel-slider>
  </ark-color-picker>
</template>
```

If your whole app is React or Vue, `@ark-ui/react` and `@ark-ui/vue` are still what I'd reach for. They're typed for your framework and feel at home in it. The web version is for when the same component has to live in more than one place.

## Switch between them

Now go back to the board at the top. Each tab on that picker is one of these: the first is HTML, the second is rendered by React and the third by Vue.

Pick a colour in one tab, then switch to another. The colour is still there, and nothing moves. They look the same because they use the same recipe, and they behave the same because they're the same elements.

I used React and Vue because they're the two most used in the [State of JavaScript 2026](https://2026.stateofjs.com/en-US/libraries/front-end-frameworks/) survey, but any UI framework works: Angular, Svelte, Preact, Lit, Solid, HTMX, Alpine. If it can put a tag on the page, it can use these.

Philippe Serhal [joked on Bluesky](https://bsky.app/profile/philippeserhal.com/post/3n5wewngvss2g) about building your whole site in every framework, then racing them on each request 😅 This is the lazier version: build the picker once, and let every framework use it.

Fun fact: the tabs are a web component too. That's `<ark-tabs>`, sitting inside a Vue page, holding a picker from React 😄

![Chrome DevTools open beside the color picker, with the React tab selected. The Elements panel shows the ark-tabs-list and ark-tabs-trigger tags, and Chrome labels each one custom-element.](/images/blog/building-for-the-web/devtools.webp){width="1912" height="864" loading="lazy"}

*The same tabs in Chrome DevTools. Chrome labels each one `custom-element`.*

## Change the page

Panda turns every token into a CSS variable. `accent` is `--colors-accent`, and everything on both boards reads it. So on a plain page, recolouring everything is one line:

```js
const picker = document.querySelector('ark-color-picker')

picker.addEventListener('valuechange', (event) => {
  document.documentElement.style.setProperty('--colors-accent', event.detail.valueAsString)
})
```

On this page I set it on the post instead of the whole document, so the rest of my site keeps its own colours.

To keep all the pickers in step, when one changes, I set `value` on the others. Setting it from code doesn't fire another `valuechange`, so they don't keep triggering each other.

The button doesn't know there's a picker, and the picker doesn't know there's a button. They only share a token. It wouldn't matter if one was rendered by React and the other was typed into an HTML file.

Pick a dark blue and then a pale yellow, and look at the text on the button. It switches between white and black so you can still read it. That part is mine: a small function checks how bright the colour is and sets a second token, `accent.fg`.

## Things to know before you try it

- **It's a pre-release.** I'm on `6.0.0-next.1`, so pin the exact version. Things can still change.
- **Import it in the browser.** The server can send the HTML, but registering the elements has to happen on the client. My React and Vue snippets import it at the top, which is fine in an app that only runs in the browser. In Next or Nuxt, move that import into `useEffect` or `onMounted`, because a top-level import also runs on the server and fails there.
- **Bring real controls.** Ark wraps your `<button>` and `<input>`, it doesn't replace them.
- **Listen on the element itself.** Ark's events don't bubble, so a normal listener on a parent won't hear them.

## That's the taste

One recipe and one set of tags, in three places. I like that the design system isn't tied to any of them.

In [my VueVerse talk](/talks) last month, I talked about Ark as the layer where you don't have to worry about how your component behaves. You bring the styles, and Ark works in your framework through an adapter.

With web components, you don't even have to think about the adapter anymore. You write the tag, and you're working with an Ark component straight away. The reactivity is already in there.

That's the exciting part for me. You can see all the layers now: Zag for the behaviour, Ark for the parts, Panda for the styles, and the browser under all of it. You can go in at any of them and hack on it, whatever framework you're using.

If you'd like to try v6 yourself, [the release post](https://github.com/chakra-ui/ark/discussions/3997#discussioncomment-20802831) has how to install it and how to move from v5. If something breaks, tell us there. It really helps.

Next time we're going back inside [Panda](/blog/series/panda-internals). Happy New Year again, and I'm glad you're here 😄
