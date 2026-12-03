// YOUTUBE.md — Episode 006 YouTube Package
//
// Video: Every Absurd Tax You've Never Heard Of Explained
// Runtime: 14:00 (840.6s) | Format: Flat-icon explainer (1920x1080 master, 1280x720 thumbnails)
//
// THUMBNAILS (3 variants — the roster IS the thumbnail)
// The thumbnail is the collection's full 2×5 icon grid, exactly as the reference
// format does it: pure white, circular medallions with thick black rims, marker
// labels beneath. NO title, NO logo, NO arrows, NO credit text.
//   bun thumbnail.mjs A   # Bare grid (reference bottom grid 1:1)
//   bun thumbnail.mjs B   # Bordered card (reference panel treatment)
//   bun thumbnail.mjs C   # Bold double-rim (largest mobile legibility)
// All 1280x720, <1MB. Same iconified assets as the intro roster and the chapter
// band (art.mjs drawEmblem), so the thumbnail can never promise a tax the film
// does not show.

// ----------------------------------------------------------
// TITLE & DESCRIPTION
// ----------------------------------------------------------

## OPTIMIZED TITLE (SEO + Clickbait Balance)
**Every Absurd Tax You've Never Heard Of Explained | Beard, Window, Salt & More**

## DESCRIPTION
Governments don't just tax things—they redesign them. In this episode, we explore 10 absurd taxes from history that didn't just raise revenue—they changed architecture, fashion, hygiene, and even the course of nations.

### CHAPTERS
0:00 — Have you ever paid a tax on your face? Or your windows?
0:04 — 1. The Beard Tax (Russia, 1698) — Peter the Great's token system
1:33 — 2. The Hat Tax (Britain, 1784) — Revenue stamps in hat linings
2:59 — 3. The Hair-Powder Tax (Britain, 1795) — The guinea-pigs who paid
4:25 — 4. The Window Tax (England, 1696) — Why houses have bricked-up windows
5:51 — 5. The Hearth Tax (England, 1662) — Warmth as a searchable offense
7:17 — 6. The Brick Tax (Britain, 1784) — Mathematical tiles & fake brick walls
8:43 — 7. The Wallpaper Tax (Britain, 1712) — Stenciled DIY decoration
10:09 — 8. The Playing-Card Tax (Britain, 1711) — Why the ace of spades is fancy
11:35 — 9. The Soap Tax (Britain, 1640s–1853) — Cleanliness as a class marker
12:55 — 10. The Salt Tax (British India, 1882) — Gandhi's Salt March
14:15 — The Pattern: Taxes Don't Ban, They Price

### SOURCES & REFERENCES
Every claim traced to primary/verifiable sources (Wikimedia Commons, Hansard, National Archives, legislation.gov.uk, museum collections). Full ledger: `SOURCES.md`

### MUSIC
**Kimiko Ishizaka — J.S. Bach, Open Goldberg Variations BWV 988 (Piano)**
- Composition: J.S. Bach (PD, d.1750) | Performance: Kimiko Ishizaka (CC0 1.0)
- Source: https://archive.org/details/OpenGoldbergVariations
- Gain: 0.34 | Trim lead: 1.7s | Swell at tail

### VISUAL ASSETS
70 licensed stills from Wikimedia Commons (CC0/CC-BY/PD) plus 10 original locally
generated emblem subjects (SDXS-512, house icon-art exception per §8.1). Full manifest:
`assets/assets-credits.csv`. All attribution is delivered here and in the CSV —
never on frame (LAW 16).

### PRODUCTION
- Direction/Research: Opuscar Studio
- Narration: Phonon TTS (Vyrmathrax the Ancient, xO8xQo3BrB8FuI6J, 1.0× native → 1.51× mix)
- Picture: Flat-icon explainer (code-drawn @napi-rs/canvas + ffmpeg)
- Emblems: one generated subject image per item, circular-masked + rimmed in code (art.mjs drawEmblem)
- Sound: Synthesized SFX (page-turn at every chapter transition) + CC0 music bed
- Fact-check: Research-sourcing workflow (≥2 sources per contested number)

// ----------------------------------------------------------
// TAGS & HASHTAGS
// ----------------------------------------------------------
tax history, absurd taxes, beard tax, window tax, salt march, gandhi, peter the great, british history, russian history, tax policy, design briefs, architecture history, fashion history, playing card tax, soap tax, hearth tax, brick tax, wallpaper tax, hair powder tax, hat tax, government overreach, unintended consequences, historical taxes explained

#TaxHistory #AbsurdTaxes #BeardTax #WindowTax #SaltMarch #Gandhi #PeterTheGreat #BritishHistory #RussianHistory #DesignBriefs #UnintendedConsequences #HistoryExplained #EveryTaxYouveNeverHeardOf #FlatIconExplainer #OpuscarStudio

// ----------------------------------------------------------
// PLAYLISTS
// ----------------------------------------------------------
1. "Every [X] You've Never Heard Of Explained" (series)
2. "History's Weirdest Laws & Taxes"
3. "How Governments Shape Daily Life"
4. "Architecture & Design History"
5. "Colonial India & Independence"

// ----------------------------------------------------------
// A/B TEST PLAN (3 variants only)
// ----------------------------------------------------------
Day 1: Variant A — clean roster, highest legibility at small sizes
Day 2: Variant B — card panel, reads as a "collection" / textbook plate
Day 3: Variant C — bold rims, strongest at mobile feed size