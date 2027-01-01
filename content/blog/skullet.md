---
title: Fighting shifting skeletons
description: "Skullet is a tool I use every day. It draws a loading skeleton from the real component, so the page doesn't shift when the data arrives."
seoTitle: "Skullet: loading skeletons measured from your real components, with no layout shift"
date: 2027-01-14
draft: true
---

::subtitle
A tool I use every day, and why I like it.
::

Layout shift gets to me.

I'd open a site, something loads, and everything just shakes. I notice it every time, and I notice it even more when it's something I'm working on. I like to get things right, so I'd keep going back to make sure I got it all.

The tool I use for that now is [Skullet](https://skullet.lochie.me), by :mention{handle="lochie" name="Lochie Axon"}.

I don't maintain it, I just use it every day and I love the idea behind it.

I used to write about the tools I use back when I was on Medium, like [nuqs](/blog/nuqs-because-urls-should-do-more), [next-intl](/blog/being-heard) and [Zod](https://iamlope.medium.com/love-language-11cc15e6160c), and this is one of those. I feel like if you're building for the web, you should be able to share the things you use.

## How I found it

:mention{handle="Royal-lobster" name="Srujan"}, my team lead at [IQ Industries](https://iqindustries.com), introduced it to us. We were working on loading states, and the idea was that we shouldn't make them by hand. We should let Skullet do it.

By hand, you build the card, then you build a second, grey version of the card for when it's loading. You try to match the height, the number of lines and the gaps. Then someone changes the card, the grey version stays the same, and the page moves again.

So you have two copies of one layout, and you have to remember both.

Here's the same card both ways. I made the first skeleton before the card had tags, and never updated it. The Skullet one only gets sample data, about someone else. Watch the line under each card:

::skullet-demo
::

## How it works

You give Skullet the real component and some sample data:

```tsx
import { Skeleton } from 'skullet/react'

<Skeleton data={user} sample={SAMPLE_USER}>
  {(user) => <Card user={user} />}
</Skeleton>
```

While `data` is empty, it renders your card with the sample, but hides it. Then it measures it, and draws a bar for each line of text and a block for each image and button. When the data comes in, the real card takes its place.

There's no second version to keep up with. If I add a line to the card, the skeleton gets that line too.

It works the same way in Vue and Svelte. There's also a web component, `<skullet-reveal>`, so it goes with everything I wrote about in [Building for the web](/blog/building-for-the-web) too 😄

## The small things

When a card that's already on the page loads again, it waits 150ms before showing the skeleton. So if the data is quick, nobody sees one.

And in development, it warns you when the skeleton and the real content are different sizes. You can add `?skullet-debug` to the URL to see if anything moved.

## There's also Boneyard

Skullet isn't the only one with this idea. [Boneyard](https://github.com/0xGF/boneyard) came out earlier in 2026, and it also makes skeletons from your real UI.

The difference is when it measures. On the web, Boneyard opens your app in a headless browser while you're building, and saves the shapes to files. Skullet measures in the page, while it's loading, so there are no files to generate. Boneyard also works with Angular and React Native, which Skullet doesn't have a version for yet.

I use Skullet because that's what we use at work, but I tried Boneyard on the same card too, in a small Vue app. I gave both the same sample data and checked 13 screen widths.

Boneyard captures three widths by default, and at those three, the line under the card moved less than a pixel. In between, the text sometimes wrapped differently, and it moved by up to 45px. Capturing more widths fixed most of that. When I added a line to the card, I had to capture it again.

Skullet wasn't perfect either. At one width, my sample took one more line than the real text, and it moved by 23px.

With Boneyard, the measuring is already done before anyone opens your site. If you're on React Native, I'd start there.

## What to watch for

The sample matters. If your sample has one line and the real text has three, the page will still move, because Skullet measured one line. So I'd pick sample data that looks like the real thing, with a real name and a real sentence.

It matters most on the first load. After that, if the same card loads again, Skullet draws the skeleton from the data it just showed.

It's also new. It came out in October and it's on `0.0.3`, so pin the version.

## Try it

```bash
pnpm i skullet
```

The [docs](https://skullet.lochie.me) let you play with the themes and the animations.

Thank you Lochie for making it, and Srujan for showing it to us 🙏
