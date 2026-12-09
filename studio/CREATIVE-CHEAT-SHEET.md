# Creative Cheat Sheet — Explainer Retention & Polish

> Use this as the creative layer on top of the studio format/laws. It does not
> override AGENTS hard laws (LAW 1-22). It tells you how to make the same format
> hit harder: hook, pacing, punchlines, empathy, and visual rhythm.

## 1. Hook formulas (pick one, fit the topic)

### A. Counter-intuitive reality flip
- "X doesn't actually exist — what you're looking at is Y."
- Then anchor to origin/scale/mechanism.
- Use for science/history myths.

### B. Personified intruder
- The concept speaks in the viewer's own voice / logic.
- Use for psychology/behavior topics.

### C. Everyday fatal trap
- A normal habit hides a real mechanism/risk.
- Use for danger/listicle explainers.

## 2. Narrative engines

### 5-stage progression (process / substance / effect)
1. Context / availability / perception
2. Mechanism (name the real system: receptor/gene/physics/economics)
3. Onset / first shift
4. Peak / consequence
5. Aftermath / punchline closer

### 3-layer empathy breakdown (psychology / social topics)
1. The mechanism (brain/system)
2. Internal feeling (what it feels like inside)
3. External reality (what outsiders miss; myth vs reality)

### List-collection explainer (flat-icon format default)
- 8–12 items, each one chapter + one emblem + 7–9 stills.
- Every item carries one larger question.
- End with synthesis that answers the larger question.

## 3. Retention mechanics (mandatory polish)

- **Double-edged trope:** every "gift" gets a cost; every "curse" gets context.
- **Stat benchmarking:** anchor numbers to vivid comparisons (odds, scale, time).
- **Punchline closers:** every chapter ends with one memorable sentence/beat.
- **Curiosity loops:** open a question, pay it off before the next chapter.
- **No dead air:** while VO speaks, there is readable visual content (LAWs 8/17/19/22).
- **Myth vs reality:** state the cinematic/common belief, then correct it with evidence.

## 4. Script craft

- Write for spoken rhythm: short sentences, clean clauses, one idea per line.
- Use cinematic metaphors for jargon ("dimmer switch", "stealth mode") but keep the real term once.
- Every factual claim is source-traceable (SOURCES.md / research-sourcing skill).
- Witty/sarcastic is allowed; never mock victims; allegations stay "allegedly" (AGENTS voice rule).
- Final line must land: a punchline, a reframe, or a clear question — not a dead slogan.

## 5. Visual/audio polish

- **One idea per beat.** Hero image/subject is obvious at first glance.
- **Motion has meaning** (LAW 22): reveal = introduce, push = approach, drift = dwell, rack = look closer, settle = land.
- **Kinetic emphasis only when needed:** use annotation `*` for reactionary commentary, not labels on every frame.
- **SFX discipline:** page-turn only on real asset changes; bell/ping only on chapter transitions; no per-cut ticks.
- **Music bed:** constant, under VO, ducked (LAW 1b).
- **Typography:** one hierarchy, no collisions, no on-frame credits (LAWS 4/6/8/16/20).

### 5.1 Visual refresh (retention)

- **Never a visually identical 4 s window.** `engine/motion.mjs` stamps refresh beats every ≤3.8 s inside a hold; `pacing-audit` fails a gap >4.2 s.
- **Refresh hierarchy:** new image (hard cut) > new information (annotation) > motion breath (1 % pull-back + 5 px nudge). Use the cheapest one that keeps the frame alive.
- **Cut on VO sentence/clause boundaries.** A long sentence may hold one image, but it must breathe every ~3.5 s.
- **Count information beats.** A stat, a name, a turn. If a 10 s stretch has none, the script is the problem, not the edit.

### 5.2 Emotional colour mapping

- Every chapter declares a `mood` (`engine/presets.mjs → MOODS`); the plate is graded through it and the annotation bar carries its accent.
- The grade is deliberately small (≤18 % tint + slight sat/contrast): it colours the argument, never fights the evidence. Band and stage stay flat house white/black.
- Colour follows the meaning, not decoration: `dread` threat · `longing` memory · `decay` exhaustion · `mania` fixation · `authority` control · `anger` injustice · `farce` absurdity · `grief` trauma · `resolve` clarity.
- Adjacent chapters shift temperature, not hue-spam. Two neighbouring chapters may share a mood when the argument continues.

### 5.3 Split aesthetics (format profiles)

| Look | What it is | Status |
|---|---|---|
| Flat-icon vector (house) | white band, black stage, licensed stills, flat emblems, marker type, hard cuts | shipped |
| Dark-mode neuro-doc | grain, glow, desaturated B-roll, procedural anatomical schematics | not built — would be a separate `format:` profile |

Do not mix them: a flat-icon film never adds grain/glow/vignette; a neuro-doc film never uses the white band. Canvas reproduces the flat 2D vector look at parity; 3D/particle/advanced compositing is out of scope (and AI media remains banned — LAW 1).

## 6. Pacing & edit rhythm

- Hard cuts on VO sentence/idea boundaries.
- 7–9 stills per chapter, 8–14 s holds (flat-icon); faster only when readable.
- Cut signature/motion preset never repeats adjacently.
- Chapter opener gets a signature reveal; chapter closes quieter (`settle`).

## 7. QC checklist (viral-readiness = craft-readiness)

- [ ] Hook lands in first 15 s.
- [ ] Every chapter has a payoff/punchline.
- [ ] Stats are concrete and compared to something felt.
- [ ] Jargon is translated, then named.
- [ ] No static/dead/black frames; motion audit OK.
- [ ] `PACING AUDIT OK`: refresh gap ≤4.2 s, every chapter has a mood, no dead-air window.
- [ ] Mood grade is subtle and consistent; annotation accents match the chapter mood.
- [ ] No on-frame credits; no text collisions; safe area OK.
- [ ] Captions/SRT clean and timed.
- [ ] End card gives a reason to subscribe/follow (CTA), not a dead slogan.
- [ ] Final file passes FINAL-FILE LAW and sounds good at normal volume.
