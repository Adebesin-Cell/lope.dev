---
title: Running the Rust compiler in the browser
description: "Panda's Rust engine ships twice: a native binding for your build, and a WebAssembly binding that runs the same compiler in a browser tab. How the browser one works without a disk, without Node, and without its own copy of the logic."
seoTitle: "Running Panda's Rust compiler in the browser with WebAssembly"
date: 2026-12-08
series: Panda internals
part: 9
---

::subtitle
One engine, two plugs. The second one runs in a browser tab.
::

::post-cover
::

*Panda internals, part 9. Start with [Build once, at build time](/blog/build-once-at-build-time) if you're new here.*

I had this in my SailsConf talk, [Rebuilding Panda's Engine](https://sailsconf.com/2026/talks/17347112-5f4c-4086-bd0d-013eb2d2ff77), and it's one of the most exciting bits of Panda CSS.

We have just two modules: one that runs in the CLI, and one that runs in browser environments.

- **`@pandacss/compiler`** for the CLI and bundlers.
- **`@pandacss/compiler-wasm`** for the browser.

The browser one powers several pieces, like the [Playground](https://play.panda-css.com) and even the Analyze feature in [Panda Studio](https://studio.panda-css.com).

## Why it has to be the same engine

Panda v1's engine was TypeScript, and it only ran in Node. So the playground, the editor tooling and the diagnostics each had their own copy of the extraction logic. Over time, they drifted. The playground could tell you one thing and your build another.

v2 fixes that by having exactly one engine. The core lives in a set of Rust crates (`pandacss_compiler`, `pandacss_extractor`, `pandacss_project` and friends). Then two thin crates wrap it, one per target:

| Crate | Target | JS package |
| --- | --- | --- |
| `compiler_napi` | Native, through [napi-rs](https://napi.rs) | `@pandacss/compiler` |
| `compiler_wasm` | `wasm32-unknown-unknown`, through [wasm-bindgen](https://rustwasm.github.io/wasm-bindgen/) | `@pandacss/compiler-wasm` |

The rule for both is the same: the binding crate only moves values across the JavaScript boundary. Anything both would otherwise implement, like turning a config into a compiled system or running your transform callbacks, lives in `pandacss_compiler`. Each binding supplies only what its host can do, like reading a file.

So when the playground shows you a class name, it's not a demo version of Panda. It's the code path your build takes.

## The browser has no disk

The first problem is boring and fundamental. A compiler reads files. A browser tab can't.

Panda's file access goes through one crate, `pandacss_fs`, and it has two features you switch between:

- `os` reads your real disk. The native binding turns this on.
- `memory` keeps files in a map in memory. The wasm binding turns this on.

Everything above it, like resolving `import { brand } from './tokens'` across files, doesn't know which one it's talking to. In the browser, the host page fills the in-memory file system first:

```js
const fs = new WasmFileSystem()
fs.addFile('/proj/tokens.ts', "export const brand = '#ef4444'")
fs.addFile('/proj/main.tsx', "import { brand } from './tokens'\ncss({ color: brand })")
```

Then extraction runs as usual, and the cross-file import resolves through the files you added. Panda folds `brand` to `#ef4444` the same way it would on disk.

The handle is cheap to share, too. Under the hood it's a reference to the same store, so one `WasmFileSystem` can feed several extractors, and an edit in one place shows up for all of them. That's what the playground needs when you type into its editor.

## The browser can't load your config

The second problem: your `panda.config.ts` is TypeScript that imports other TypeScript. On the native side, Panda bundles it with Rolldown. Rolldown is Node-only, so the browser can't do that step.

So the browser path splits the work into three steps:

1. Read your `panda.config`.
2. Turn it into a **snapshot**: a plain, JSON-safe version of the resolved config.
3. Hand that snapshot to the engine.

That's why the playground shows your real recipe names instead of a made-up demo config. The engine never needs to bundle anything. It gets the config already resolved.

Some config can't be JSON, though. A `utility.values` function or a `transform` is real JavaScript. Those travel next to the snapshot as callbacks, and the wasm compiler calls back into JavaScript when it needs them. Same as the native one.

If you're building tooling, there's a driver that wires this up for you:

```ts
import { createBrowserDriver } from '@pandacss/compiler-wasm'

const driver = await createBrowserDriver({
  snapshot,                       // the resolved config, plus callbacks
  sources: { '/src/app.tsx': code }, // staged into the in-memory fs
})
```

## Two builds of the same wasm

`@pandacss/compiler-wasm` actually ships the WebAssembly twice:

- **`pkg-web`** is an ES module that fetches the `.wasm` file when you call `init()`. This is the browser one.
- **`pkg-node`** is CommonJS and loads the `.wasm` as soon as you require it. It's there for tests, Vitest and server rendering.

Both come from the same Rust build. There's also a `/web` entry point that leaves `pkg-node` out of its module graph completely, so a browser bundle doesn't end up carrying Node shims it can't use.

Loading it is a one-time thing. The playground keeps a single promise, so the module is fetched and started once per page:

```ts
let promise: Promise<WasmModule> | null = null

export function loadWasm(): Promise<WasmModule> {
  if (!promise) {
    promise = init().then(() => {
      wasmModule.installPanicHook?.()
      return wasmModule
    })
  }
  return promise
}
```

That `installPanicHook` is a small thing I like a lot. Without it, a panic in Rust shows up in the browser as `unreachable executed`, which tells you nothing. With it, you get the Rust panic message and location in the console.

## A different trade at the boundary

The two bindings cross into JavaScript differently, on purpose.

The native binding declares a mirror type for every value it hands to JavaScript. It's more code, but each call is cheap. Even the config goes across as one JSON string, because that's cheaper than letting the binding walk a JavaScript object property by property.

The wasm binding mostly doesn't bother. It uses `serde-wasm-bindgen`, so most values cross as plain serialized JavaScript objects. That costs a little more per call, and saves a lot of code to maintain.

Why the difference? Because the native binding is the hot path. It runs every time you build. The wasm one runs in a playground and a studio, where a person is typing. A few extra microseconds per call doesn't matter there. Keeping the two bindings from drifting apart does.

It also fixed a small thing for free. The native side needed a tagged shape to tell a real `null` in your code (`css(null)`) apart from a value Panda couldn't work out (`css(getConfig())`). Through serde, `null` and `undefined` already come out different, so the wasm side didn't need it.

## A third one you'll probably never see

There's one more WebAssembly build, and it's not the browser one. `@pandacss/compiler-wasm32-wasi` comes from the native crate, not the wasm one. It exists for places like StackBlitz's WebContainers, where Node runs in the browser but native `.node` files can't load.

It keeps the native binding's exact JavaScript surface, so the CLI and bundler plugins work unchanged on top of it. Different job, different package.

## Where it runs today

- **The Playground**, [play.panda-css.com](https://play.panda-css.com). You type, it extracts and generates CSS in the tab.
- **[Panda Studio](https://studio.panda-css.com)'s Analyze usage.** You give Studio your design system spec and your source files, and it tells you which tokens are used and which aren't, using the real compiler. Studio keeps one compiler per spec, so switching between files doesn't start the engine again. Nothing gets uploaded.

Both use the same published package you can install. Neither has its own copy of the extraction logic anymore.

## What this means for you

- **You don't need to install it for normal use.** Your build uses the native binding. `@pandacss/compiler-wasm` is for tooling.
- **If you build tooling on Panda,** for an editor, a docs site or a playground, use it instead of reimplementing extraction. `createCompiler` or `createBrowserDriver` gives you the same results your users' builds will.
- **When the playground and your build disagree, that's a bug now.** It used to be expected. If you see it, please open an issue.

## One engine to fix

The playground, Studio and your build all run the same Rust now. When we fix a bug in the engine, all three get the fix in the same release.

*Next, part 10: [How to ship a design system](/blog/ship-a-design-system). If you missed the earlier parts: [Build once, at build time](/blog/build-once-at-build-time), [Every style is an atom](/blog/every-style-is-an-atom), [Look it up once](/blog/look-it-up-once), [Panda never runs your code](/blog/panda-never-runs-your-code), [What runtime means in Panda](/blog/what-runtime-means-in-panda), [The IR behind your ternary](/blog/the-ir-behind-your-ternary), [How Panda makes cva fast](/blog/how-panda-makes-cva-fast), [Cold vs warm](/blog/cold-vs-warm), [The dumb code that's faster](/blog/the-dumb-code-thats-faster).*
