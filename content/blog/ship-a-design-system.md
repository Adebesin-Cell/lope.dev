---
title: Ship a design system, don't regenerate it
description: "How Panda CSS v2 lets an app build on a design system with one config field. What panda lib publishes, why it ships atoms instead of CSS, how the app hydrates them with its own theme, and why the design system is a chain, not a graph."
seoTitle: "How Panda CSS v2 consumes a design system: panda lib, build info and designSystem"
date: 2026-12-17
series: Panda internals
part: 10
draft: true
---

::subtitle
One field in the app. One command in the design system. Everything else is already built.
::

::post-cover
::

*Panda internals, part 10. Start with [Build once, at build time](/blog/build-once-at-build-time) if you're new here.*

<!-- Lope: your intro. Possible way in: why consuming a design system was the part of v1 people asked about most, or your own experience building one on Panda (only if you're happy to say which). -->

## How it used to look

In Panda v1, using a component library from an app meant wiring three things by hand:

```ts
import { acmePreset } from '@acme/ds/preset'

export default defineConfig({
  presets: ['@pandacss/dev/presets', acmePreset],
  importMap: '@acme/ds',
  include: ['./src/**/*.{ts,tsx}', './node_modules/@acme/ds/dist/panda.buildinfo.json'],
})
```

A preset for the theme. An `importMap` so Panda knew `@acme/ds` was a styled-system. And an `include` entry that reached into `node_modules` for a build info file. Miss one and the components render with no styles.

In v2, the same app looks like this:

```ts
export default defineConfig({
  designSystem: '@acme/ds',
  include: ['src/**/*.{ts,tsx}'],
})
```

The rest of this post is what happens behind that one field.

## What panda lib ships

The design system runs one command, `panda lib`. It writes three files under `panda/` in its output folder (`dist` by default) and updates the package's `exports` so apps can import them:

- **`lib.json`**, the manifest. The package name, the Panda version range it needs, where the other two files are, and the import paths for its styled-system (`@acme/ds/css`, `@acme/ds/recipes` and so on).
- **`preset.mjs`**, the design system's resolved config compiled into a preset. Tokens, recipes, conditions, utilities, and options like `prefix` and `jsxFramework`. Only app-specific fields like `include` and `outdir` are left out.
- **`buildinfo.json`**, everything Panda extracted from the design system's source.

The manifest is small:

```json
{
  "schemaVersion": 1,
  "name": "@acme/ds",
  "version": "1.0.0",
  "panda": "^2.0.0",
  "preset": "./preset.mjs",
  "buildInfo": "./buildinfo.json",
  "importMap": {
    "css": "@acme/ds/css",
    "recipes": "@acme/ds/recipes",
    "patterns": "@acme/ds/patterns",
    "jsx": "@acme/ds/jsx",
    "tokens": "@acme/ds/tokens"
  },
  "files": ["../src/button.tsx", "../src/checkbox.tsx"]
}
```

## Atoms, not CSS

You might expect a design system to ship its CSS. It would be the simplest thing. But a stylesheet is final. The app couldn't change a token, couldn't add a condition, and would end up with two stylesheets: the design system's and its own.

So `buildinfo.json` doesn't hold a stylesheet. For `css()` and `cva()` calls, it holds the atoms from [part 2](/blog/every-style-is-an-atom): a property, a value and its conditions. Recipes from the config keep their grouped class names, and keyframes keep their blocks. Every string goes into one table and the entries point at it by index, which keeps the file small:

```json
{
  "strings": ["display", "flex", "color", "brand", "_hover"],
  "atoms": [
    { "p": 0, "v": 1 },
    { "p": 2, "v": 3, "c": [4] }
  ]
}
```

The first atom is `display: flex`. The second is `color: brand` on hover. The value is stored the way it was written, `brand`, not the colour it resolved to when the design system was built.

The build info also records, for every source file, which atoms and recipe parts that file uses, and which component each export comes from. That's what lets an app load only what it imports.

## The app hydrates them

When your app runs with `designSystem: '@acme/ds'`, Panda:

1. Finds `@acme/ds/panda/lib.json` through the package's `exports`.
2. Loads the preset, then merges your config on top. If you both define `spacing.6`, yours wins, and Panda notes it in an info diagnostic.
3. Checks the manifest's Panda range against the Panda you're running, and stops the build if it doesn't match.
4. Reads the build info and loads the atoms straight into your engine.

Panda never parses the design system's components. It doesn't need to. The atoms are already there, the same shape your own `css()` calls turn into.

And because those atoms keep values like `brand` as written, your engine resolves them with **your** merged theme when it writes the CSS. Change a design-system token in your config and the design system's components follow. You ship one stylesheet that covers both.

If you only use a few components, you can turn on:

```ts
export default defineConfig({
  designSystem: '@acme/ds',
  optimize: { treeshakeDesignSystem: true },
})
```

Panda scans your source once, sees `import { Button } from '@acme/ds'`, and loads only the atoms from the files behind `Button`. It also follows imports between those files, so a Checkbox that renders a Label from a sibling file keeps the Label's styles. It's off by default, and namespace or side-effect imports (`import * as ds`, `import '@acme/ds'`) still load everything.

## When the build info can't be trusted

Build info is a published file, so sometimes it's missing, from an older schema, or broken. Panda doesn't guess in that case. It falls back to the `files` in the manifest, the source files `panda lib` saw that the package actually publishes, re-extracts them, and warns you to rebuild with `panda lib`. If there are no files to fall back to, it stops with an error instead of shipping a stylesheet that's quietly missing rules.

There's one more case. The design system owns its class name options: `hash`, `prefix` and `separator`. Its build info was made with those. If your app sets a different prefix, the class names baked into the design system's components no longer match the CSS your app writes. Re-extracting can't fix that, because the components keep the class names they were built with. They render unstyled. Panda warns you and tells you to leave those options unset so you inherit them.

## Re-export, don't regenerate

Your app still runs `panda codegen`, and normally that writes a full `styled-system` folder: `css`, `cx`, the recipe and pattern runtimes, helpers. But the design system already shipped all of that. Generating a second copy means two runtimes in your bundle doing the same job.

So with a design system, codegen writes an overlay. Your `styled-system/helpers` comes from `@acme/ds/helpers`. Your `styled-system/css` becomes a re-export of `@acme/ds/css`. Recipes and patterns the design system owns are re-exported too. Your app only generates files for its own recipes and patterns.

The overlay backs off in three cases:

- **Your app adds conditions, breakpoints, utilities or tokens.** The design system's `css` doesn't know about them, so `css` stays local. The design system's recipes and patterns are generated locally too, because they import the design system's own `css`. Helpers still come from the design system.
- **Your app changes a runtime option**, like `jsxFramework`, `strictTokens` or `shorthands`. The design system's runtime was built for different settings, so the whole styled-system is generated locally.
- **The design system has a parent.** The overlay turns off completely. More on that next.

None of these break your styles. You just get more of a local styled-system, the same as any Panda project. The class name options are the exception, as above: changing those does break the design system's components.

## A chain, not a graph

A design system can build on another one. `@acme/marketing-ds` can extend `@acme/foundations`. The child sets `designSystem` in its own config, and `panda lib` records the parent in the child's manifest.

When your app consumes `@acme/marketing-ds`, Panda walks up: child, then parent, then the parent's parent, until a manifest has no `designSystem`. It merges presets root first, hydrates every level, and passes tree-shaking selections up so a parent only loads what the child actually uses. Tokens and CSS come out right across the whole chain.

Two choices keep this simple.

**The field is singular.** An app has one `designSystem`, and a manifest has one parent. So the structure is always a straight line. Two design systems can never both feed the same app from the side, which is the case that raises the hard questions: whose `colors.brand` wins, whose conditions, whose layer, whose hash space. Most cases that look plural aren't. A charts package that uses `@acme/ds` is a consumer, so it goes in `include`. A brand that extends a base is a chain. Panda also refuses a chain where two different packages share a name, or one depends on itself.

**The overlay only works with a single design system.** With a parent in the chain, both packages export `css` and a jsx factory. Re-exporting both with `export *` collides, and JavaScript quietly drops the name. Doing it right needs a way to tell the two roots apart, and that adds real complexity. So a chain of any depth, two levels or five, generates the full local styled-system. You pay for a duplicated runtime, and in exchange the simple case stays simple.

## What this means for you

- **If you consume a design system,** set `designSystem` and remove the preset, `importMap` and build info `include` you had in v1. Panda reports an error if the design system is still in `include`.
- **Leave `hash`, `prefix` and `separator` to the design system.** Set them there, and your app inherits them.
- **Add tokens and conditions freely.** It costs you the overlay for `css`, not correctness.
- **If you publish one,** run `panda lib` after `panda codegen`, and let it manage the styled-system `exports` in your `package.json`. The [build a design system](https://panda-css.com/docs/design-systems/build-a-design-system) and [consume with Panda](https://panda-css.com/docs/design-systems/consume-with-panda) guides walk through both sides.
- **Use a chain only when you need one.** Every level merges and hydrates correctly, but any chain loses the overlay.

## That's 2026

<!-- Lope: your closing for the year. Ten parts and an interlude since October. A line about what's next after the break is fine, but no promises about Panda's roadmap. -->

*If you missed the earlier parts: [Build once, at build time](/blog/build-once-at-build-time), [Every style is an atom](/blog/every-style-is-an-atom), [Look it up once](/blog/look-it-up-once), [Panda never runs your code](/blog/panda-never-runs-your-code), [What runtime means in Panda](/blog/what-runtime-means-in-panda), [The IR behind your ternary](/blog/the-ir-behind-your-ternary), [How Panda makes cva fast](/blog/how-panda-makes-cva-fast), [Cold vs warm](/blog/cold-vs-warm), [The dumb code that's faster](/blog/the-dumb-code-thats-faster), [Running the Rust compiler in the browser](/blog/the-compiler-in-your-browser).*
