---
title: Start call, voila
description: "I grew up writing down every word a speaker said. Then work got busier, and I built a local call recorder with a Swift script, whisper.cpp and Claude. This is how it went, and every way it broke."
date: 2026-12-20
---

::subtitle
I used to write meeting notes by hand. Now I say "start call", and it's just, voila.
::

## Notes by hand

I was trying to step up at work, and the best way I could see to do that was to be properly involved in more meetings. Not just attend them. Actually keep up with them.

For a long time, my way of doing that was by hand. I'd write the notes myself, and sometimes transcribe the whole thing. It's a skill I picked up growing up. My brother was very, very good with transcription, and with a little help here and there, I learned to get down everything a speaker said, and to type that fast. I'm very grateful for that upbringing, because I still use it for a lot of churchy notes 😅

But work meetings are different. There are usually a lot of people speaking, from all over, and sometimes I'm not fully awake yet. I haven't had my coffee, and it's like, "Okay, how do I actually get all of this?" Hmm.

Tbf, I never really explored other ways. Slack and Discord calls can't be recorded, so you can't keep a record of them anyway. I just left it as a gray area. Sigh.

## My friend and his Pi

Then my friend :mention{handle="MarvelNwachukwu" name="Marvel"} showed us his setup. He has a Raspberry Pi that runs his cron jobs and a couple of things we use in our workspace, and he'd just added a new service to it: it recorded every call on his computer, across every app, and gave him a summary. TL;DR, key points, decisions, action items, the audio right under it. Very, very nice setup.

::tweet{url="https://x.com/marvel_codes/status/2126786798710083703" name="Marvellous" handle="marvel_codes" avatar="/images/blog/my-own-call-recorder/marvel-avatar.webp" date="10:14 PM · Nov 28, 2026" verified}
This weekend, did some studying on improvements I could make to my self hosted server.

Improved robustness and cut down on resources usage across various services like my polymarket and hyperliquid trading bots and my job post ingester ( I think I should build a job board since everyone is building one these days lmao)

Monitored improvements made to [@oyajam_app](https://x.com/oyajam_app) services and this one really gives me joy. Getting about 500-700 weekly traffic organically and about 300 plays (the service has mostly been on autopilot since October)
::

He also shared how the Pi backs itself up to GitHub, [here](https://x.com/marvel_codes/status/2126913928324121011).

Is this what you call being tempted by an angel? 😇

I didn't have that kind of compute lying around, so I thought, okay, let's see how I could actually do mine. Build mine, a few bits of Claude, and here we go.

The first version recorded the whole call, voice and everything, and gave me a transcript. I was like, "Wow, it actually did it." It didn't feel like a lot of work, and that was cool. Too easy, honestly. Is this what they call computer use? (Kidding.)

## How it works

It's mostly a small Swift program. When I say "start call", it records two things on separate tracks: what my Mac plays, which is everyone else on the call, and my mic.

When I say "stop call", whisper.cpp turns that into a transcript on my laptop, so nothing leaves my machine. Claude writes the summary, and a note shows up in Apple Notes.

It doesn't actually know who anyone is. It only knows which lines came from my mic and which came from everyone else. So the summary works out who's who from the conversation itself: someone says a name, someone greets someone, and it remembers that this is the person who was talking.

FWIW, it works on any call app, because it doesn't care where the sound comes from.

::callout{type="important" title="Quick disclaimer"}
Where it's necessary, I ask for permission before recording a call 🙏
::

## The Sage call

I kept testing it on calls, and it was working well so far. Until a call with Sage, the lead maintainer of Chakra UI.

Sage and I were having a very, very long chat, and somehow a call came in between, and something broke. I thought my recording was fine, because the recorder said it was still running. But when I stopped it, the transcript only had about 15 minutes. And I was like, "What?!" Puzzled...

When I dug in, it was one of those "some kind of issue happened" situations. The recorder kept running, but it had quietly stopped saving audio, and nothing told me. Hmm, weird.

That was when I said, okay, let's strengthen the system a bit. Now it checks itself all the time:

- If macOS stops the recording, it restarts itself and pings me.
- If no audio comes in for 45 seconds, it alerts me and restarts.
- If it crashes completely, it tells me to record on my phone instead.

I tested it a lot, including forcing a restart in the middle of a recording to see if both pieces came back as one transcript. They did. Phew.

And funny enough, the very next call came back as "nothing recorded". My fix expected pieces to stitch together, and a normal call with no restart had none, so the most common case got dropped. Fixed that too. Classic.

The call I missed, though, I had to write down by hand from memory. It was a humbling experience. Software reliability doesn't always ship, because edge cases happen, and edge cases are very, very weird.

## Tonight

Tonight I recorded a two-hour strategy workshop, and people were waiting on the recording afterwards.

I stopped the call, and the summary came back saying no speech was captured. Every line of the transcript, for almost two hours, was `[BLANK_AUDIO]`. Wait, what? I was there. People talked.

The audio was fine. I took two minutes from the middle, ran whisper on just that, and it came back with words. The call had started quietly, whisper decided it was listening to silence, and it held on to that idea for two hours. Stubborn.

So now the recorder cuts long calls into 10-minute chunks, so one quiet stretch can't take the whole call down with it. I also moved to a bigger whisper model, `large-v3-turbo`, which handles our accents way better. Parts that came out garbled before now read properly. Running three chunks at once made my fan go off. Sweats 😅. So now it does one chunk at a time.

Then I noticed the echo. When I take calls on speakers, my mic hears everyone too, so their voices get recorded twice, a little apart. My first fix just turned my mic down whenever the other side was talking. It worked, kind of. But whenever we talked over each other, my own words went quiet too.

So I went for real echo cancellation: take the exact audio my speakers played, work out how it shows up in my mic, and subtract it. I tried ffmpeg's built-in filter first. Different settings, a few rounds. Nothing changed. Hmm.

Turns out my Mac saves what the speakers play a little later than what the mic hears, about a fifth of a second. So in my recordings, the echo showed up before the sound that caused it. The filter was looking for it in the wrong direction. Puzzled...

Once I lined the two tracks up, a small Python script does the cleanup. The echo is basically gone, and my own voice comes through the same as before. Phew.

## Forgetting to press start

In the morning, I joined a call and forgot to press record. Some minutes in, someone mentioned my name, and I had no notes of anything before that, so it was surprising. The recorder was fine. I just didn't have the time to start it.

I was like, "I think I should sync something," so I connected it to my calendar. Now whenever a meeting is about to start, I get a chime, and a pop-up asks if I want to record.

![The Call Recorder pop-up: "Weekly sync is starting. Record it?" with Not now and Record buttons.](/images/blog/my-own-call-recorder/record-prompt.webp)

Quick huddles aren't on my calendar, so for those it waits for my mic to turn on and asks then.

I also added a button to my Dock. One click starts a recording. If one is already going, it shows how long it's been running and lets me stop it. Whichever way I start or stop it, it all goes through the same switch, and the transcript and summary kick off by themselves.

The first time I clicked it, macOS blocked it, because the button needed its own permission to record audio. So I allowed it, and now it works.

## Voila

Over time, I've come to enjoy these fixes, because the recorder has become part of my workflow. All I need to do is say "start call", or click Record when it asks, and it's just, voila.
