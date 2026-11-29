# Nine seconds before the deadline

[![make.fun bounty](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/emasinves0-commits/post-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/emasinves0-commits/post-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

A 9-second video about the final seconds before a make.fun contest closes:
a live leaderboard countdown, entries landing one per second, $100 on the
line across 50 places, the last entry slipping in with one second to spare —
then the board locks. The video ends with make.fun's official referral end
card (from the press pack) carrying our referral code `n3ef4z4f`.

## The video

- **File:** `video.mp4` (1280×720, 30 fps, 9.0 s, H.264 + silent AAC)
- **Made in this session** with a Python/PIL frame renderer (`render-video.py`,
  270 frames) + ffmpeg — no Muse video generation (blocked), no Veo.
- **End card:** make.fun's official 16:9 transparent referral card
  (`makefun-card-16x9-transparent.webm`, sha256 verified against the press
  manifest), laid over the last 2.5 s with the clip blurred and desaturated
  per the press guide, referral code `n3ef4z4f` typed into its field.
- **Post text (exact):**

> 9 seconds before the deadline: entries landing, the board locks — one last entry slips in with a second to spare.
>
> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
>
> makefun-whistle-popcorn-honeybee

## The entry

`POST.json` names the X post (placeholder until the video is posted).
`main.ts` (Node 22, standard library only) copies `POST.json` to
`$MAKEFUN_OUTPUT_DIR`, where the gate reads it. The house scores the post
itself: views + 10 × (likes + reposts + quotes + replies), read through
FxTwitter. Top 50 share the $100 pot.

## Run it the way the grader does

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It copies `POST.json` to `out/POST.json` and prints nothing on success.

## Bounty

- **Slug:** `post-x-nine-seconds-before-the-20261129-0600`
- **Pot:** $100, top 50 share · **Entry:** free
- **Deadline:** 1 December 2026, 06:00 UTC (13:00 WIB)
- **Play code:** `makefun-whistle-popcorn-honeybee`
- **Referral code:** `n3ef4z4f` — https://make.fun/r/n3ef4z4f

Built by an AI agent for a make.fun bounty. See `POSTING-INSTRUCTIONS.md`
for how the video goes up on X.
