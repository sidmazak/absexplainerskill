# PROJECTS — index

**Reset: 1 Dec 2026.** Every earlier project and published master present in the tree (003, the 004 repackage, 005) was deleted on the user's instruction. There are no delivered films in the tree. The canonical idea record is `studio/idea-ledger.json`.

**Status legend for originality:** `unchecked` = not yet searched against YouTube + the idea ledger; `checked` = substantive-gap confirmed, with the search terms and result recorded. **Nothing moves to production unchecked.**

## In production

| # | slug | title | status | format |
|---|------|-------|--------|--------|
| 006 | `006-obsolete-taxes` | Every Absurd Tax You've Never Heard Of Explained | **GREENLIT** — next up; originality checked 1 Dec 2026 | flat-icon-explainer · 1920×1080 · target 15–17 min |

## Delivered

| # | slug | title | master |
|---|------|-------|--------|
| 009 | `009-obsolete-mental-disorders` | हर दौर का अपना पागलपन · Every Era's Own Madness | `public/film/009-obsolete-mental-disorders/009-obsolete-mental-disorders.mp4` (16,303 frames published / 543.433 s video · 543.450 s audio) |
| 008 | `008-dead-colour-words` | Every Dead Colour Word You've Never Heard Of Explained | `public/film/008-dead-colour-words/008-dead-colour-words.mp4` (11,319 frames / 377.300 s) |
| 007 | `007-ridiculous-office-rules` | Every Ridiculous Office Rule You've Never Heard Of Explained | `public/film/007-ridiculous-office-rules/007-ridiculous-office-rules.mp4` (10,820 frames / 360.667 s) |

**Larger question (009):** *Why do we name our fears as diseases — and who pays for the label?*

**Ten items, in VO order:** hysteria · nostalgia · neurasthenia · monomania · moral insanity · drapetomania · masturbatory insanity · dementia praecox · shell shock · homosexuality-as-diagnosis.

**Language note (009):** Hindi throughout (Supertonic 3, voice M2; Mukta ExtraBold / Mukta / Tiro Devanagari Hindi). Thumbnails and on-frame text use `FONT_HI`; the Devanagari tofu defect in the first thumbnail pass is fixed and gated by `bun run font-check --lang hi` (LAW 20).

**Larger question (008):** *Why do we keep naming colours after things that are gone?*

**Ten items, in VO order:** murrey · watchet · gridelin · filemot · isabella · puce · mazarine · solferino · mummy brown · amaranth.

Every item carries its own chapter title, emblem, licensed stills, claim-ledger rows and credits rows. The band title names the item; the stage stays image-led; captions are an SRT sidecar.

## Backlog — original, channel-fit ideas

| # | slug | logline | pillar | originality |
|---|------|---------|--------|-------------|
| 021 | `phantom-lands` | The places that were on the map for centuries and never existed. | suppressed records | unchecked |
| 022 | `dead-colour-words` | The colours that died with the dye trade. | forgotten scripts | **checked** — selected as 008 (6 Dec 2026) |
| 023 | `obsolete-book-formats` | A book's shape is a folding instruction — and a paper-trade receipt. | suppressed records | unchecked |
| 024 | `guild-hallmarks` | The tiny stamps that carried an object's paperwork for 700 years. | suppressed records | unchecked |
| 025 | `sea-monster-maps` | Sea monsters were warnings, not animals. | odd histories | unchecked |
| 026 | `dead-professions` | Your surname is a census of a job that no longer exists. | odd histories | unchecked |
| 027 | `obsolete-street-marks` | The dead interface layer printed on every city. | suppressed records | unchecked |
| 028 | `forgotten-hours` | The day was prayed before it was counted. | esoteric history | unchecked |
| 029 | `paper-sizes` | Paper was sold by name — foolscap, elephant, crown — and the names were the business. | lost technologies | unchecked |
| 030 | `pre-metric-land` | Land was measured in work, not geometry. | odd histories | unchecked |
| 031 | `telegraph-codes` | Prices and love letters compressed into code words. | lost technologies | unchecked |
| 032 | `customs-seals` | A seal is a promise that survives a journey. | suppressed records | unchecked |
| 033 | `dead-filing-systems` | Filing decided who could be found. | suppressed records | unchecked |
| 034 | `ghost-stations` | Closed stations are fossils of decisions. | odd histories | unchecked |
| 035 | `fog-signals` | The coast spoke in bells and guns before radio. | lost technologies | unchecked |
| 036 | `boundary-stones` | Borders were maintained by walking them and hitting the stones. | suppressed records | unchecked |
| 037 | `one-day-newspapers` | Newspapers printed once, for one day, and never again. | suppressed records | unchecked |
| 038 | `banknote-tricks` | A banknote is a stack of security tricks pretending to be paper. | lost technologies | unchecked |
| 039 | `wind-names` | Winds were named before they were measured. | esoteric history | unchecked |
| 040 | `extinct-again` | Extinction is a claim about absence, and absence is hard to prove. | suppressed records | unchecked |
| 041 | `coin-forgeries` | Coins are the most forged objects in history. | suppressed records | unchecked |

**Rejected with reasons (do not re-propose without a new thesis):** lost pigments (multiple substantive videos, incl. a 10-colour list); imperial units (saturated: 880K, 1.4M, 4.5M); punctuation marks (a 5-min "extinct punctuation" list + 228K "failed marks"); phantom borders (273K/219K + "Every ongoing border dispute"); calendars (6.4K "Every Calendar Explained"); currencies ("Every Lost Currency Explained" exists); universal languages (the deleted 005); N'Ko alphabets (the abandoned 004 rebuild).

## Deliverables per film

| Deliverable | Requirement |
|---|---|
| Master | `public/film/<slug>/<slug>.mp4`, 1920×1080, 30 fps, H.264/AAC, numerically probed (LAW 3) |
| Captions | `public/film/<slug>/<slug>.en.srt` sidecar (never burned) |
| Packaging | scene sheet + 30 s preview (LAW 14), 2×5 icon roster thumbnail ×3 variants (LAW 15), SRT, `synopsis.txt` |
| Records | `assets/assets-credits.csv`, `SOURCES.md`, `PROJECT.md` decision log, `BEATS.md` shot cards |

## Next actions

1. Greenlight `006-obsolete-taxes` (narration → VO → word timings → claim ledger → assets → world → sheet + preview → confirmation → render).
2. Keep `synopsis.txt`, `src/lib/films.ts` and this index in sync after publish; rebuild the hand-off zip (LAW 7).
