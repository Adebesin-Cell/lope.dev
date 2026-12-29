---
title: My 2026, wrapped
description: "My year in review: finishing school, four open source projects, a church platform turning one, a lot of writing, and what the year taught me."
seoTitle: "2026 wrapped: a year of open source, BethelFlow and writing"
date: 2026-12-27
updated: 2026-12-28
draft: false
tag: Retrospective
---

::subtitle
Spotify does one every year, so I thought, why not me haha.
::

![My 2026, wrapped. A looping L for Lope in black on white, with 2026 Wrapped in the corner.](/images/blog/2026-wrapped/cover.svg){loading="eager" fetchpriority="high"}

It's that time of the year, so I'm looking back at what I did in the last 12 months.

At the start of 2025 I wrote a really long list of goals, to be honest. A lot of them came true this year, just later than I planned and kind of in a different shape. Some didn't happen at all, and that's fine too.

So this is my 2026, wrapped.

## School

I finished school this year. B.Eng in Computer Engineering at FUTA, with a 2:1. It took five years, and ASUU did a number on us along the way 😅 Fun fact: I got a 5.00 in my Industrial Training semester, and I'm still happy about that one. I was also inducted into the Nigerian Society of Engineers at convocation, so it's officially Engr. Lope now 😄

::photos
![Me in my blue convocation gown, smiling and holding up my cap while sheets of paper fly around me.](/images/blog/2026-wrapped/convocation.jpg)
![Me in a pinstripe suit with the convocation hood over one shoulder, standing beside my gown and cap on a stand.](/images/blog/2026-wrapped/convocation-2.jpg)
::

The full story deserves its own post. I'm still writing it, and I hope to finish it in the first quarter of 2027.

## Open source

I'm a maintainer and release manager on [Chakra UI](https://chakra-ui.com), [Ark UI](https://ark-ui.com), [Zag](https://zagjs.com) and [Panda CSS](https://panda-css.com). [Chakra v4](https://github.com/chakra-ui/chakra-ui/discussions/10959) is next on my plate.

I think being a maintainer was kind of scary at first, especially with all the security issues we had going on this year. There was the workload, the learning curve, and a whole community trusting someone new with something they build on. What I say in issues and reviews matters, so I've learned to be careful with it.

A lot of the work is quiet: answering questions on Discord, and the internal decisions that happen before a release goes out.

The part I'm proudest of is the part nobody really sees: release notes, migration guides, fixing a bug once so it's fixed in every framework. I think that's what makes people trust a library enough to build on it.

### Around the ecosystem

I also got to show up in a few places outside the Chakraverse this year:

- I opened a PR to make [Ark UI a base for shadcn/ui](https://github.com/shadcn-ui/ui/pull/10121). It's still open, but seeing almost 250 reactions on it was wild 😅
- I became a maintainer on [archiver](https://github.com/node-archiver/archiver) with :mention{handle="gameroman" name="Roman"}, who is bringing it back to life. I helped with the README, the migration guide and a few fixes, though I haven't been as active as I'd like. Next year, hopefully.
- I've been building a [playground for next-intl](https://github.com/amannn/next-intl/pull/2084), a place to try translations, formatters and the Intl APIs right in the browser. It's not merged yet, but it's one I'm really excited about.
- I added a Chakra UI and Ark UI playground and integration docs to [RedwoodSDK](https://github.com/redwoodjs/sdk), and LLM-friendly docs actions to [next-safe-action](https://github.com/next-safe-action/next-safe-action).

## What we shipped

None of this is mine alone. It's what we shipped as a team across the Chakraverse, and I'm happy I got to be part of it.

Panda CSS 2.0 came out with a new engine written in Rust, a smaller install and a faster build. It's on 2.8 now, and I told the whole story in [Panda internals](/blog/series/panda-internals). The year as a whole is in Panda's [2026 year in review](https://panda-css.com/blog/2026-year-in-review).

[Ark UI v6](https://github.com/chakra-ui/ark/discussions/3997#discussioncomment-20802831) is the one I spent most of my year on. I picked it up after Chris started it, and it's been a good ride. Most of the work has been deciding the API structure, and making the workflow easier for both agentic systems and the humans using it.

We shipped the first v6 pre-release today 🎉 It isn't stable yet, and I hope it is about a month after this post.

[Zag v2](https://github.com/chakra-ui/zag/discussions/3430) brought one data attribute per part, new machines and typed props. It's going through some restructuring, but most of the work is done. What's left is testing and fixing bugs, so you can expect it to be stable very soon.

Across all four, we did 90 stable releases, and the main packages passed 200 million downloads this year. I'm sure that number will be bigger by the time this post is out.

We shipped way more than I can fit here, though. Every project in the Chakraverse is getting its own year in review, so I'll leave the details to those 😄 [Panda's](https://panda-css.com/blog/2026-year-in-review) and [Ark's](https://ark-ui.com/blog/2026-year-in-review) are out already, and I'll add the others here when they're out. <!-- TODO: link the other reviews once they're out -->

## npmx

[npmx](https://npmx.dev) gave me a lot of confidence with open source this year.

When I first joined, I was very overwhelmed. There were so many good people in the room that my ideas felt shallow next to theirs, and I felt very out of place. I kept asking myself how I'd ever contribute there.

So I did the little I could. If you look back at my first PRs, they're very small fixes: a bug here, a question there, a conversation on Discord. I didn't have much confidence in what I was doing. But the more time I spent with everyone, the more confident I got in the things I work on. Then, as it would have it, I got to build a couple of pages.

I built the [brand page](https://npmx.dev/brand), with logo downloads and a logo you can recolour, and the [noodles archive](https://npmx.dev/noodles), a little museum for every npmx logo we've shipped, where each one gets its own page with its story and credits. Along the way I added a download button to package pages and social preview images for compare pages, and made big org pages like `@types` load without hanging.

::photos
![The npmx brand page in dark mode: the npmx wordmark on dark and light backgrounds, each with SVG and PNG download buttons.](/images/blog/2026-wrapped/npmx-brand.jpg)
![The logo customiser on the npmx brand page: the npmx wordmark with its slash recoloured coral, a row of accent colours, a dark or light background toggle, and SVG and PNG downloads.](/images/blog/2026-wrapped/npmx-brand-recolour.jpg)
![The npmx noodles archive in dark mode: the word noodles in a circle over the moon, with the latest noodle logos in cards below.](/images/blog/2026-wrapped/npmx-noodles.jpg)
![The Artemis II noodle's own page on npmx: the moon-themed npmx logo, its active dates, the PR it shipped in, and credits to Alex Savelyeva and Alfon.](/images/blog/2026-wrapped/npmx-noodle-artemis.jpg)
::

Some things didn't make it in this year, like the events page and the ecosystem CI work. I hope they get some attention next year.

## Day job

This was my fourth year at [IQ Industries](https://iqindustries.com) 😅, the team behind [IQ.wiki](https://iq.wiki) and [IQ AI](https://iqai.com). I'll probably write a post next year when I hit five.

I started the year on [ADK-TS](https://adk.iqai.com), our open source framework for building AI agents in TypeScript. I worked on the trace view, so you can see what an agent did at each step, along with some plugins and the docs for them. In August, [Mabel](https://feyidesigns.com/) and I rebuilt the IQ AI website, in English, Korean and Chinese. She designed it and I built it.

Most of my year went into something we haven't launched yet, though 🙃 It's called [TuPredices](https://www.tupredices.com/), a prediction market for football, politics and music in Peru. I can't say much about it yet, but the waitlist is open.

This year I worked closely with [Srujan](https://srujangurram.me), [Marvel](https://www.marvellousnwachukwu.com/), [Aliu](https://x.com/_Aliu_Salaudeen) and Mabel, and I got to know them a lot better. They're really, really amazing. Honestly, everyone I've worked with at IQ has been, the people who've moved on and the ones still here, and that includes our CTO, :mention{handle="kesar" name="César"} 😄

## BethelFlow

[BethelFlow](https://www.bethelflow.com/) is my baby. It turned one this year, and I'm its CTO. Churches across Nigeria, the UK, Italy and Germany now run real Sundays on it, checking people in and welcoming first-timers.

The first-timers are the part I care about most. Every one of them is someone who might have walked out after service and never come back, and now a church knows them by name. Things like that, and automated messaging, are what make a church a better place, on infrastructure it can rely on.

In November the whole team finally met in one room. I got the Midnight Rescue award, voted by the team, which says a lot about my sleep this year 😅 We had a lot of fun, and we talked about where we want to take it next. I wrote the long version in [A small wish](/blog/a-small-wish).

In October I also started learning motion design, making launch videos and ads for BethelFlow, mostly with [HyperFrames](https://github.com/heygen-com/hyperframes) by HeyGen. Release videos, referral and giving ads, our Wrapped launch, the church directory film, and a hiring video so far. I'm still early, but watching a static design come alive never gets old 😄

## Writing

I rebuilt this site in June, and I've written a lot since then. 26 posts, and 12 of them are parts of [Panda internals](/blog/series/panda-internals). Almost 2,000 people from over 90 countries stopped by, most of them from the US and Europe.

The most read post was [Running the Rust compiler in the browser](/blog/the-compiler-in-your-browser), and it's also the highlight of my year. It got featured in [Bytes](https://bytes.dev/archives/544), and [Rust Bytes](https://x.com/rustaceans_rs/status/2131518435616080087) shared it too. I didn't send it anywhere, so I still don't know how they even found it 😄

One big surprise was opening PostHog and seeing thousands of hits in one hour, and I was like, what happened? Over 700 people have spent time on it since, which is way more than I expected.

My reason for starting the series was simple. I'd watched a lot of developers write about what they maintain, like :mention{handle="gaearon" name="Dan Abramov" href="https://overreacted.io"} on React, :mention{handle="antfu" name="Anthony Fu" href="https://antfu.me"} on the tools he builds and :mention{handle="danielroe" name="Daniel Roe" href="https://roe.dev"} and :mention{handle="HugoRCD" name="Hugo Richard" href="https://hugorcd.com"} on Nuxt. They write about what they build, show you how they think, and build a community around it along the way.

I wanted the same for mine. I wanted to show people what Panda actually looks like on the inside, and clear up the misconceptions. That goes for humans and for agents, since there's a human behind every agent too. The code is open source, but reading code doesn't tell you why it was written that way. Someone still has to walk through it and explain the judgement calls, and I think that's also what gives agents good reasons to trust it. The docs cover a lot, but not everything belongs in docs.

It also made me consistent. I always had plans to write, but not always a topic, and what better topic than [the thing I maintain](/blog/practice-what-you-maintain)?

Most of all, the Panda CSS and Chakra UI communities kept me going. Seeing people actually use Panda, talk about it and reply to these posts is what keeps me writing ❤️ I'm really grateful for all of you, and I'll keep writing.

I also wrote 12 posts on the ecosystem blogs:

- [Zag v2](https://v2.zagjs.com/blog/zag-v2)
- [One attribute per part](https://v2.zagjs.com/blog/one-attribute-per-part) in Zag
- [Build a Zag adapter for your framework](https://v2.zagjs.com/blog/build-a-zag-adapter)
- [Panda CSS 2.0](https://panda-css.com/blog/panda-css-v2), with Sage and Esther
- [See your design system, and what it uses](https://panda-css.com/blog/see-your-design-system)
- [Introducing Tour](https://ark-ui.com/blog/introducing-tour) in Ark UI
- [Meet FloatingPanel](https://chakra-ui.com/blog/chakra-3.36-floating-panel)
- [Introducing DateInput](https://chakra-ui.com/blog/chakra-3.37-date-input)
- [Introducing Command](https://chakra-ui.com/blog/chakra-3.38-command)
- [Q2 & Q3 2026 Recap](https://chakra-ui.com/blog/q2-q3-2026-recap) for Chakra UI
- [2026 year in review](https://panda-css.com/blog/2026-year-in-review) for Panda CSS
- [2026 year in review](https://ark-ui.com/blog/2026-year-in-review) for Ark UI

## Talks and events

I gave [two talks](/talks) this year. One at SailsConf on rebuilding Panda's engine, and a brand new one on Ark UI as a behaviour layer for [VueVerse](https://vueverse.in), a Vue community in India. Both were remote.

Thank you to [K.O.O](https://x.com/Dominus_Kelvin) for giving me the stage at SailsConf, to [Revanth](https://www.linkedin.com/in/revanth-kumar-patha-9246841a0/) and VueVerse for having me, and to [Eman Fatima](https://www.linkedin.com/in/eman-fatima-b27609407/), a fellow VueVerse speaker, for her honest feedback on my talk. VueVerse even sent me a certificate 😄

![My VueVerse certificate of speaker appreciation for VueVerse Global Connect 5, 17 December 2026, signed by Revanth Kumar Patha, founder of VueVerse.](/images/blog/2026-wrapped/vueverse-certificate.jpg)

I also showed up in person more: OCX Africa ([day 1](/blog/ocx-africa-day-1) and [day 2](/blog/ocx-africa-day-2)), [4HerFrika's Stride conference](https://4herfrika.org/impact/two-steps-forward), and Celebration Church International's Reboot Camp, which I didn't know I needed haha. It was really a blessing.

## Giving back

I volunteered to rebuild the site and academy platform for [4HerFrika](https://4herfrika.org). They mentor young African women in tech, business and beyond, and it's a cause I really care about. Helping young women build strong foundations early is how they go on to build sustainable careers, and that's important stuff.

## Music

Spotify says I listened for 50,562 minutes this year. That's about 35 days of music.

I'm in the top 0.5% of Tate McRae fans, which I'm not even going to defend haha. My top song was The Passion by Hillsong Worship, with 284 plays, and Hillsong was my number 3 artist, between Sabrina Carpenter and Ariana Grande.

Fun fact: my top genre was Afrobeats, but not one of my top 5 artists makes Afrobeats. I don't know how either. Spotify also thinks my listening age is 22 (maybe I am 22 😛), and that my favourite place to listen is "a luxe shower with good acoustics". It isn't wrong.

I now keep track of what I listen to on my [media page](/media?type=song). It comes straight from my Spotify.

## Books

This one is kind of funny. When I first drafted this, I was one book short of my goal of three. Then I finished Thirteen by Steve Cavanagh, so the goal is done.

The three: The Silent Patient by Alex Michaelides, Around the World in 80 Days by Jules Verne, and Thirteen. The Silent Patient was so good, I gave it 8.7.

Thirteen was mind-blowing. Kane was fascinating, and Eddie was really, really good. I think I spent 200 minutes finishing the last 25% of it. I gave it 8.5. The scariest part isn't the man Kane, or even Holten. It's that you can be innocent and the evidence says otherwise. If anything, I'd have preferred the ending left on a cliff. Maybe Kane escaped 😅

My longest reading streak was 10 days.

I keep track of my books there too, on the [books tab](/media?type=book).

## Gym

School took most of my time this year, so I barely trained, and I lost the gains I'd built in 2025. This month I started again: push-ups, legs and abs at home first, and I've been back in the gym since 23 December 😄 I write down every session now, the weights, sets and reps, so each week I know what to beat.

I used to curl about 12 kg, and I hope to get to 20 kg by the end of 2027 😛

## What carried me

God, first. Most mornings this year, I started the day with quiet time with Him. Some days I missed it, and on those days even 20 minutes helped. It's the thing I'm most thankful for this year.

My family and my close friends showed up for me this year. I made some really intentional friends in 2026, and I'm grateful for them.

I also stepped away from social media for most of the year, apart from posting what I write. I didn't miss it as much as I thought I would.

## Moments I keep

Finishing school, and my family being proud of what it took to get there.

:mention{handle="segunadebayo" name="Sage"} making me a maintainer. Someone the React world trusts, trusted me with Chakra.

And the BethelFlow team, finally in one room.

## What 2026 taught me

**Learning is work.** I learned that shipping fast without understanding the layer underneath catches up with you. So I've started treating time spent studying how something works as part of the job.

**Know what you don't know.** I used to think leads were the people who knew everything. I think now it's more like knowing where the gaps are, and saying so.

**Plan your days.** Late this year I started running my days off my calendar. When something's done I strike it through, and when it's not I move it. Seeing what actually happened changed how I plan.

## Thank you

To everyone who read, shared, replied or sent a post to a friend this year: thank you. I don't take any of it for granted.

A few people I want to name:

- **[Sage](https://adebayosegun.com)**, for trusting me with Chakra, Ark, Zag and Panda.
- **[Esther](https://estheradebayo.dev)**, my fellow maintainer across the Chakraverse, who is just amazing.
- **[Kevin Kalisa](https://github.com/kalisaNkevin)**, who shipped components like DateInput and the command palette across Ark and Chakra this year.
- **[Drey](https://www.linkedin.com/in/damilare-bakare/)**, my co-founder at BethelFlow, for starting this with me and trusting me with it.

## 2027

I'm really optimistic about 2027 😄 My theme for next year is simple: fewer things, deeper.

God first. Then the people who were there before any of this. Then the work, with my full attention on whatever I pick up. I said yes to almost everything this year, so I want to be more careful with my yeses.

That's it for 2026. If any of this resonated, come say hi on [X](https://x.com/I_am_Lope). See you next year.
