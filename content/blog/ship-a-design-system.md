---
title: How to ship a design system
description: "How Panda CSS v2 lets an app build on a design system with one config field. What panda lib publishes, why a design system ships atoms instead of a stylesheet, what the app does with them, and why design systems form a chain, not a graph."
seoTitle: "How to ship a design system with Panda CSS v2: panda lib, build info and designSystem"
date: 2026-12-17
series: Panda internals
part: 10
draft: false
---

::subtitle
One field in the app. One command in the design system. Everything else is already built.
::

::post-cover
::

*Panda internals, part 10. Start with [Build once, at build time](/blog/build-once-at-build-time) if you're new here.*

When we planned v2, we asked people what they wanted from Panda. Speed came first, which is no surprise. But the longer the threads went, the more they were about something else: sharing a design system between apps.

Teams of every size were doing it, from a small UI kit in a monorepo to a design system used across hundreds of repos. And they kept hitting the same setup problems. I spent a lot of time going through those threads and looking at how other tools handle it, and that research shaped how design systems work in v2.

This post is the result: how you ship a design system with Panda, and what happens on both sides. It's for apps that run Panda themselves. If your apps don't, you ship a plain stylesheet instead, and the docs cover that in [consume without Panda](https://panda-css.com/docs/design-systems/consume-without-panda).

## How it used to look

In v1, an app had to wire up a design system by hand:

```ts
import { acmePreset } from '@acme/ds/preset'

export default defineConfig({
  presets: ['@pandacss/dev/presets', acmePreset],
  importMap: '@acme/ds',
  include: ['./src/**/*.{ts,tsx}', './node_modules/@acme/ds/dist/panda.buildinfo.json'],
})
```

A preset for the theme. An `importMap` so Panda knew `@acme/ds` was a styled-system. And an `include` entry that reached into `node_modules` for a build info file. Three settings, and when a path broke or the import map was off, it was on you to work out which.

In v2, the app names the design system and that's it:

```ts
export default defineConfig({
  designSystem: '@acme/ds',
  include: ['src/**/*.{ts,tsx}'],
})
```

The rest of this post is what happens behind that field.

## What panda lib ships

The design system runs one command, `panda lib`. It writes three files under `panda/` in its output folder (`dist` by default), and updates the package's `exports` so apps can import them:

- **`lib.json`**, the manifest. The package name, the Panda version range it needs, where the other two files are, and the import paths for its styled-system.
- **`preset.mjs`**, the design system's resolved config as a preset. Tokens, recipes, conditions, utilities, and options like `prefix` and `jsxFramework`.
- **`buildinfo.json`**, everything Panda extracted from the design system's source.

The manifest looks like this:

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

## Atoms, not stylesheets

The obvious option is for a design system to ship its finished stylesheet. But a stylesheet is final. The app couldn't change a token or add a condition, and it would end up with two stylesheets: the design system's and its own.

So `buildinfo.json` ships the design system's styles in their smallest form: the atoms from [part 2](/blog/every-style-is-an-atom). A property, a value and its conditions. Recipes from the config keep their grouped class names, and keyframes keep their blocks. Every string goes into one table, and the entries point at it by index:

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

The app then builds those atoms back into its own stylesheet. Because the values are kept as written, they resolve against the app's theme. Change a design system token in your config and its components follow. You ship one stylesheet that covers both.

The build info also records which atoms each source file uses, and which component each export comes from. That's what lets an app load only what it imports, which I'll get to.

## What it looks like in a real app

In my [SailsConf talk](https://sailsconf.com/2026/talks/17347112-5f4c-4086-bd0d-013eb2d2ff77), I showed [Montcha](https://studio.adebesin.com), a small studio of apps I built on one design system. It had four apps when I gave the talk, all Vue, and this is the whole Panda config for one of them:

```ts
export default defineConfig({
  designSystem: '@montcha/ui',
  include: ['./app/**/*.{vue,ts}'],
  outdir: 'styled-system',
  preflight: true,
  strictTokens: true,
})
```

One line points at the design system. When I measured it for the talk, packing the design system took 0.21 seconds, and setting up an app took 0.08.

When an app like that runs, Panda does four things:

1. **Finds `lib.json`** through the design system's package `exports`.
2. **Loads the preset**, then merges your config on top. If you both define `spacing.6`, yours wins.
3. **Checks the manifest.** If your Panda version is outside the range the design system was built for, it stops with an error that says so.
4. **Reads the build info** and loads the atoms straight into your engine.

Panda never parses the design system's components. The atoms are already there, the same shape your own `css()` calls turn into.

If the build info is missing, from an older schema or broken, Panda doesn't guess. It re-extracts the source files listed in the manifest and warns you to rebuild with `panda lib`. If there's nothing to fall back to, it stops with an error instead of shipping a stylesheet that's quietly missing rules. That fallback only works if your package actually publishes those files, so check that your `package.json` `"files"` includes them. `panda lib` warns you when it doesn't.

One thing to know: the design system owns its class name options, `hash`, `prefix` and `separator`. Its components were built with those class names. If your app sets a different prefix, those components render unstyled, and Panda warns you to leave the options unset so you inherit them.

## Don't repeat, don't regenerate

Your app still runs `panda codegen`, and normally that writes a full `styled-system` folder. But the design system already shipped most of it. So with a design system, codegen re-exports instead. Your `styled-system/helpers` comes from `@acme/ds/helpers`, and your `styled-system/css` re-exports `@acme/ds/css`. The design system's recipes and patterns are re-exported too. Your app only generates files for its own recipes and patterns.

Most apps never override anything in their design system, and for them nothing extra gets generated at all.

When you do add things, Panda generates locally only what has to change:

- **If your app adds conditions, breakpoints, utilities or tokens,** `css` stays local, because the design system's `css` doesn't know about them. The design system's recipes and patterns are generated locally too, since they import its `css`. Helpers still come from the design system.
- **If your app changes a runtime option** like `jsxFramework`, `strictTokens` or `shorthands`, the whole styled-system is generated locally, since the design system's runtime was built for different settings.

And if you only use a few components, you can turn on tree-shaking:

```ts
export default defineConfig({
  designSystem: '@acme/ds',
  optimize: { treeshakeDesignSystem: true },
})
```

Panda scans your source once, sees `import { Button } from '@acme/ds'`, and loads only the atoms from the files behind `Button`. It follows imports between those files too, so a Checkbox that renders a Label from a sibling file keeps the Label's styles. It's off by default, and namespace or side-effect imports (`import * as ds`, `import '@acme/ds'`) still load everything.

## A chain, not a graph

A design system can build on another one. `@acme/marketing-ds` can extend `@acme/foundations`. The child sets `designSystem` in its own config, and `panda lib` records the parent in the child's manifest. When your app consumes the child, Panda walks up the chain, merges the presets from the root down, and loads every level's build info.

![Allowed: a chain where @acme/foundations feeds @acme/marketing-ds, which feeds your app, one parent per manifest. Not allowed: a graph where @acme/base feeds two design systems that both feed the same app.](/images/blog/ship-a-design-system/chain.svg)

What Panda doesn't allow is a graph, where two design systems both feed into a third, or one splits and later joins back. Your app has one `designSystem`, and every manifest has one parent, so the structure is always a straight line: C builds on B, and B builds on A. Panda also refuses a chain where two different packages share a name, or one depends on itself.

That rules out a whole class of hard questions. If two design systems both define `colors.brand`, whose wins? Whose conditions, whose layer? Most cases that look like they need more aren't. A charts package that uses `@acme/ds` is a consumer, so it goes in `include`. A brand that extends a base is a chain.

There's one trade-off. The re-exports from the last section only work with a single design system. With a parent in the chain, both packages export `css` and a jsx factory, and re-exporting both with `export *` collides. So a chain of any depth generates the full local styled-system. Everything still merges and loads correctly; you just pay for a duplicated runtime.

## If you're building one

On the design system side, the whole setup is two commands and a watch mode:

```json
{
  "scripts": {
    "lib": "panda codegen && panda lib",
    "watch": "panda codegen && panda lib --watch"
  }
}
```

Let `panda lib` manage the styled-system `exports` in your `package.json`. You only write the main `"."` entry yourself. The [build a design system](https://panda-css.com/docs/design-systems/build-a-design-system) guide walks through the package side, and [consume with Panda](https://panda-css.com/docs/design-systems/consume-with-panda) covers the app side.

## That's it for 2026

This is the last part of the series this year. I'm taking a break over Christmas, and I'm still writing a post about my year, with a few things to look forward to in 2027.

If you're new here, [part 1](/blog/build-once-at-build-time) is the place to start. Merry Christmas, and happy holidays.

*If you missed the earlier parts: [Build once, at build time](/blog/build-once-at-build-time), [Every style is an atom](/blog/every-style-is-an-atom), [Look it up once](/blog/look-it-up-once), [Panda never runs your code](/blog/panda-never-runs-your-code), [What runtime means in Panda](/blog/what-runtime-means-in-panda), [The IR behind your ternary](/blog/the-ir-behind-your-ternary), [How Panda makes cva fast](/blog/how-panda-makes-cva-fast), [Cold vs warm](/blog/cold-vs-warm), [The dumb code that's faster](/blog/the-dumb-code-thats-faster), [Running the Rust compiler in the browser](/blog/the-compiler-in-your-browser).*
