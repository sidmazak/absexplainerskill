---
name: reaction-sourcing
description: Source, verify, trim and place real licensed reaction clips for Opuscar films. Vlipsy is the ONLY allowed reaction source (search -> clip page -> direct CDN preview mp4). memes.co.in and other meme sites are discovery-only because their terms forbid reuse; do not download/embed from them. No Internet Archive/PD-classic fallback unless the user explicitly approves a specific source. Binding rules: reactions are occasional, always land on a narration beat, an overlay is always muted (any clip can be an overlay once its audio is stripped), full-frame is only for a clip whose dialogue is the point inside a real voiceover gap, and a reaction is never shown longer than 4.0 s (target 3.0 s). Use when a project plans `T.reactions`, when writing `REACTIONS.md`, when a beat needs a reaction cutaway, or when auditing an existing reaction plan.
---

# Reaction Sourcing - real clips, short, on the beat

This skill is the binding workflow for every reaction clip in every film.
AGENTS.md LAW 23 is the hard law; this file is the craft and the sourcing
procedure. `studio/REACTIONS.md` is the technical schema and engine contract.

A reaction is a **real, licensed video clip** of a human/character reacting,
used as a brief punctuation mark on a narration beat. It is never a
self-drawn reaction card, never a text sticker, never an AI-generated clip.
A full-screen takeover is only for a clip used with its own audio; everything
else is an ellipse overlay with the audio stripped.

---

## 1. Non-negotiables

| Rule | Value |
|---|---|
| Hard maximum on screen | **4.0 s** - anything longer fails the audit |
| Target duration | **3.0 s** (2.4-3.0 s is the sweet spot) |
| Minimum duration | 1.2 s (below that it reads as a glitch) |
| Overlay | **always muted** - any clip can be an overlay once its audio is stripped |
| Full-frame | only for a clip whose **dialogue is the point**, inside a real VO gap |
| Narration during a full-frame clip | **paused** - no VO under clip dialogue |
| Narration during an overlay | keeps running; overlay audio is stripped at prep |
| Frequency | occasional: >=35 s between starts, <=1 per 55 s on average, <=8 per 10 min |
| Full-frame budget | <=2 per 10 min |
| First reaction | not before 20 s |
| Last reaction | must end >=20 s before the film ends |
| Placement | anchored to a VO segment boundary, a still refresh beat, or a hard cut |
| Same clip | never twice in one film |
| Same side | never twice in a row (overlay) |
| On-frame text | **none** - no captions, labels, credits, arrows, stickers, emoji |
| Self-made reaction art | banned - source a real clip or skip the beat |
| AI-generated clips | banned (LAW 1) |

A film can ship with **zero** reactions if no suitable real clip exists. It
must never ship with a fake one. Skipping is documented in `REACTIONS.md`.

---

## 2. Source of record: Vlipsy (ONLY)

**Use Vlipsy only.** Do not source reactions from Internet Archive, Wikimedia
video dumps, PD movie compilations, YouTube, social reposts, or any other site
unless the user explicitly names and approves that exact source.

Workflow:
1. Open `https://vlipsy.com/search/<url-encoded query>` and pick a clip that
   matches the beat (face/action first, not the caption).
2. Open the clip page. Read the visible title and the page metadata.
3. Extract the preview video URL from `meta[property="og:video"]` / the player
   source. The public CDN form is:
   `https://cdn.vlipsy.com/clips/meta/<hashid>/480p-watermark.mp4`
   (this is the URL Vlipsy serves to the browser; keep the exact URL in the
   plan and credits row).
4. Download that file to `assets/reactions/<clip-id>/source.mp4`.
5. QC the actual frames for a visible watermark/logo. If a watermark is
   present or the clip is not the one you intended, reject it and pick another.
6. Record the clip page URL, title, performer/work name if visible, the CDN
   URL, and the license lane in `reactions.mjs` and the credits CSV.

**License lane for Vlipsy clips:** document as
`Vlipsy public preview clip - used as brief transformative commentary/reaction;
source page + CDN URL recorded; no endorsement implied`. This is the
documented commentary lane, not a CC0 claim. Keep the use short (<=3 s),
muted on overlays, and tied to a specific narrated point.

### Discovery only - never embed

- **memes.co.in** - discovery/reference only. Its Terms forbid copying,
  reproducing/republishing, or commercial use without prior written consent.
  Learn the meme name/beat there, then source the actual clip from Vlipsy.
- Pinterest, Tenor, GIPHY, KnowYourMeme, Google thumbnails, social reposts,
  Internet Archive, YouTube - discovery/reference only unless the user
  explicitly approves a specific non-Vlipsy source.

### Hard rejects

- Any clip not sourced from Vlipsy (unless user explicitly approved).
- Any clip you cannot trace to a real source page.
- Any clip whose terms forbid reuse and no commentary lane applies.
- Any clip with a baked-in watermark/logo/caption you cannot avoid.
- Any clip that is basically the whole joke with no narration value.
- Any clip of real private individuals in a humiliating context.
- AI-generated faces/reactions, self-made "meme cards", emoji stickers.

### 3.1 Search

```
https://vlipsy.com/search/<url-encoded query>
```

Good queries are **emotions and beats**, not demographics:

`shocked`, `what`, `confused`, `eye roll`, `disgusted`, `laughing`,
`facepalm`, `deadpan`, `no way`, `yikes`, `thinking`, `done`, `scream`,
`side eye`, `disappointed`, `relieved`, `nervous laugh`, `betty boop`,
`popeye`, `buster keaton`, `little rascals`, `felix the cat`.

Do **not** search "indian man" or any other demographic label. A reaction is
cast for the emotion and the joke, not the audience's passport.

### 3.2 Clip page and file

A result links to `https://vlipsy.com/clips/<slug>-<hashid>`. The page's
`og:video` meta is the public preview:

```
https://cdn.vlipsy.com/clips/meta/<hashid>/480p-watermark.mp4
```

Verified on this machine (Dec 2026): the meta file returns HTTP 200,
854x480 H.264 + AAC, ~4-5 s. The protected renditions
(`https://cdn.vlipsy.com/clips/<hashid>/480p.mp4`, `720p.mp4`, `1080p.mp4`)
return **401** - do not scrape them.

The file is named `-watermark`; **QC a frame at 1 s and at the last frame
before using it**. If a visible Vlipsy mark is present, reject the clip (or
use a properly licensed download route); never crop or paint over a
watermark.

### 3.3 Download protocol

```bash
mkdir -p studio/projects/<slug>/assets/reactions/<clip-id>
curl -L -o studio/projects/<slug>/assets/reactions/<clip-id>/source.mp4 \
  "https://cdn.vlipsy.com/clips/meta/<hashid>/480p-watermark.mp4"
ffprobe -v error -show_entries stream=width,height,codec_name,duration \
  -of default=noprint_wrappers=1 \
  studio/projects/<slug>/assets/reactions/<clip-id>/source.mp4
ffmpeg -v error -y -ss 1 -i .../source.mp4 -frames:v 1 .../qc-1s.png
```

Record on the clip object: page URL, hashid, title, performer/work, lane,
license note, in-point, source duration.

### 3.4 What not to use

- `memes.co.in` - **discovery only**. Its terms (checked Dec 2026) grant
  "personal, non-commercial transitory viewing only" and forbid copying,
  modifying, or commercial/public use. Do not download or embed its media.
- TikTok/Instagram/YouTube rips - unlicensed and often watermarked.
- Pexels/Pixabay "AI generated" bundles (`content.pexels.com/aigc-bundle/`)
  - banned by LAW 1. Human-shot Pexels clips are a clean fallback when a
  generic human reaction is genuinely better than a meme.
- Any clip with a visible watermark, burned-in subtitle, channel logo, or
  another creator's handle.

---

## 4. Selection rubric

Score every candidate 1-5 on each; reject anything below 3 on legibility.

1. **Instant read** - the emotion is clear in the first 0.4 s at 430 px wide.
2. **Face size** - head fills at least a third of the frame height.
3. **Motion** - a real change happens (eyes widen, head turns, laugh), not a
   static stare.
4. **Context fit** - the reaction answers the exact narration line; it is not
   a generic "funny face" pasted on.
5. **Clean frame** - no watermark, logo, caption, phone UI, or distracting
   background text.
6. **Tone** - punches up at the absurd authority, never down at victims.
7. **Trimability** - a clean in-point and out-point exist inside 4 s.

Prefer clips where the reaction **starts** at the in-point. A clip that
needs 1.5 s of setup before the expression is useless.

---

## 5. Placement grammar

### 5.1 Always on a beat

Resolve the anchor against the **gapped** clock:

- `{ seg: 'S09', edge: 'end' }` - the line lands, then the reaction answers
  it (preferred for punchlines).
- `{ seg: 'S12', edge: 'start' }` - reaction opens the new thought.
- A still refresh beat or a hard cut is also a beat, but the segment anchors
  are the default because they follow the narration.

Never place a reaction at an arbitrary time in the middle of a word. The
audit fails an unresolved anchor.

### 5.2 Overlay (always muted)

- Ellipse, 430 x 300 design px, thick white ring + soft shadow.
- Lanes: `right-high` (default), `left-high`, `right-mid`. Bottom-left is
  reserved for the `*` annotation, so never place the ellipse there.
- 60 px inside the stage edges; never touches the band, the note, or the
  safe-area band.
- In: 0.28 s scale 0.84 -> 1.0 + alpha, slight rotation settle.
- Hold: a 1-2 % drift, never static.
- Out: 0.34 s alpha + scale 1.04 + two offset ghost echoes, then gone.
- Audio muted. Narration continues.

### 5.3 Full-frame (dialogue is the point)

- Only when the clip has real audio (a line, a scream, a laugh).
- The plan inserts a VO gap: `lead` 0.15 s after the punchline, the clip,
  then `tail` 0.25 s before narration resumes. The gap is baked into
  `timings.mjs`; the audio builder inserts the same silence.
- The clip is contain-fit inside the 1920 x 877 stage (complete image, black
  pillars are fine), 0.10 s fade from black, holds to the cut, then cuts back
  to the still that was already holding underneath.
- Never two full-frame clips in the same chapter.
- The full-frame clip is the exception, not the house style: <=2 per 10 min.

### 5.4 Cadence and variation

- >=35 s between reaction starts; <=1 per 55 s average; <=8 per 10 min.
- Alternate overlay side and lane. Never two `right-high` in a row.
- Mix one full-frame audio beat into a run of silent overlays only when the
  script has a genuine punchline pause; never stack them.
- Do not put a reaction in the first 20 s or the last 20 s.
- Do not put a reaction on a sensitive victim passage, a death, or a
  disclosure beat. Reactions are for absurd authority and farce.
- A chapter may have zero reactions. Silence is a tool.

---

## 6. Integration (per project)

```
studio/projects/<slug>/
â”œâ”€â”€ reactions.mjs                 plan + clip registry (source of truth)
â”œâ”€â”€ REACTIONS.md                  human-readable plan/QC table
â”œâ”€â”€ assets/reactions/
â”‚   â”œâ”€â”€ manifest.json             generated by reaction-prep
â”‚   â””â”€â”€ <clip-id>/
â”‚       â”œâ”€â”€ source.mp4            downloaded clip (provenance)
â”‚       â”œâ”€â”€ audio.wav             trimmed dialogue (full-frame only)
â”‚       â”œâ”€â”€ frames/f_00001.jpg    trimmed 30 fps sequence
â”‚       â””â”€â”€ meta.json             fps/count/width/height/hasAudio
â”œâ”€â”€ timings.mjs                   T.reactions + T.reactionGaps (generated)
â”œâ”€â”€ world.mjs                     draw hook + prepare()
â””â”€â”€ audio.mjs                     VO gap insertion + reaction audio mix
```

Commands:

```bash
# 1. download + trim + extract frames/audio
bun studio/tools/reaction-prep.mjs --project studio/projects/<slug>

# 2. validate duration/cadence/mode/anchor/files/credits
bun studio/tools/reaction-audit.mjs --project studio/projects/<slug>

# 3. regenerate the clock (gaps included), rebuild audio, QC stills
cd studio/projects/<slug>
bun _gen_timings.mjs
bun audio.mjs
bun render.mjs still <reaction-midpoint>
```

The audit must print `REACTION AUDIT OK` before `--sheet`, `--preview` or a
full render. It fails on:

- duration > 4.0 s or < 1.2 s;
- an overlay carrying audio (overlays are muted by construction), or a
  full-frame without audio;
- full-frame without a VO gap, or narration text overlapping the clip;
- a start closer than 35 s to the previous start;
- more than 8 reactions per 10 minutes, or more than 2 full-frame per 10;
- first start < 20 s or last end > DUR - 20 s;
- an unresolved anchor, a missing clip/frames, or a missing credits row;
- two overlays in a row on the same side;
- a full-frame clip longer than its gap.

---

## 7. Audio rules

- Overlay: **muted** - `reaction-prep` never writes `audio.wav` for an
  overlay-only clip, so its source audio cannot leak. The bed and VO continue.
- Full-frame: clip audio at dialogue level, normalized to about -16 LUFS
  mono, 40 ms fade in / 60 ms fade out, no music duck jump beyond the normal
  speech duck.
- Narration is paused for the whole full-frame window (inserted silence in
  the VO track), then resumes on the next segment.
- The music bed keeps running under the reaction (it is part of the film),
  ducked by the VO bus because the reaction audio lives in the VO track.
- Never let the clip's audio overlap the first or last syllable of a VO
  segment. The `lead`/`tail` exist for this.

---

## 8. Credits (off-frame, mandatory)

Every reaction gets a row in `assets/assets-credits.csv`:

```csv
assets/reactions/<id>/source.mp4,reaction,"<clip title> - <performer/work>","<performer/studio>","Vlipsy public preview - brief transformative commentary/reaction; source page + CDN URL recorded; no endorsement implied",<clip page URL>,"Muted ellipse overlay, 2.6 s, trimmed in/out, watermark QC noted; see REACTIONS.md."
```

- No license/credit text on any frame (LAW 16).
- Attribution is satisfied by the CSV + the video description block.
- The row must name Vlipsy as the source and include the clip page URL (and
  the CDN URL in the note/plan).

---

## 9. QC checklist (every reaction, in context)

1. Watch +/-3 s around the reaction at full speed: does the cut land on the
   punchline, or does it step on the next word?
2. Is the whole reaction <=4.0 s on the timeline (not just the source)?
3. Overlay: is the ellipse fully inside the stage, clear of the band, the
   `*` note and the safe-area band? Does the ghost-out leave cleanly?
4. Full-frame: does the VO actually stop, does the clip audio start on the
   first frame, and does the next narration start after the tail?
5. Frame at the midpoint: is the face readable at 430 px? Any watermark,
   logo, caption, or UI?
6. Does the clip mock the victim instead of the authority? If yes, cut it.
7. Is the next still already holding underneath when the full-frame ends -
   no black frame, no flash?
8. Is the credits row present and accurate?
9. Run `reaction-audit` and the LAW 4 safe-area sweep.

---

## 10. Failure modes (banned)

- A 5-second clip because "it was funny" - hard fail.
- A full-screen clip without its own audio - use the ellipse overlay instead.
- An overlay that plays the clip's audio - strip it at prep time.
- A loud clip over narration - narration must pause.
- A reaction every chapter / every 20 s - overload.
- A reaction on a victim, a death, or a disclosure - tone fail.
- A self-made "reaction card", text sticker, emoji burst, or AI face - banned.
- A watermarked or logo-bearing clip - banned.
- A clip with no credits row - banned.
- An anchor "somewhere near" the line - must be a resolved beat.
- Two overlays on the same side back to back - variation fail.
- A full-frame clip that ends on black because the still underneath was not
  holding - motion fail (LAW 22).


