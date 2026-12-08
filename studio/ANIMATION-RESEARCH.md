# Animation Research — From Slideshow to Cinema

**Status:** research only · no production code changed · 8 Dec 2026  
**Scope:** flat-icon explainer (`format: flat-icon-explainer`) and the paper-world format; future films (010+).  
**Question:** the current still animation reads "beginner level." What would make it professional, dimensional and genuinely engaging — without breaking the house laws or the flat-icon identity?

---

## 1 · TL;DR

**Recommendation: a hybrid "FX unit", not a rewrite.**

Keep the existing Bun + `@napi-rs/canvas` engine as the film's director and timing authority. Add a second renderer — **HyperFrames** — for a small number of **3–10 second hero shots**: real Three.js depth, shader transitions, 3D type, paper/ink reveals, focus racks and camera moves. Render those shots at the exact clock windows, composite them into the canvas film, and leave the rest of the pipeline (VO, SRT, music, QC, safe areas) untouched.

Why this is the strongest option:

- **HyperFrames is Apache-2.0 and free for local rendering.** Node ≥ 22.19 + FFmpeg; both are already on this machine. It renders deterministic frames by seeking a paused GSAP timeline — the same "one clock" discipline the studio already uses.
- **It speaks the right languages:** HTML/CSS/JS, GSAP, Three.js, WebGL/WebGPU, Lottie, Anime.js, WAAPI — and it has a **448-block catalog** covering 3D motion, shader transitions, camera rigs, kinetic type, paper/ink effects, charts and maps.
- **It outputs exactly what a compositor needs:** MP4, **transparent WebM**, **ProRes 4444 with alpha**, and **RGBA PNG sequences**.
- **Measured on this machine:** 5 s of 3D glass-shard title rendered in 51 s (0.26 s/frame); 4 s domain-warp transition in 54 s; 3.5 s focus rack in 50 s; 2.6 s paper-collage reveal in ~70 s; a hand-built 3D depth stack in 47 s. A full Three.js PBR carousel hit **6.1 s/frame (7 m 48 s for 6.7 s)** — the cost ceiling that defines the two-tier rule in §6. A 60 s FX budget is roughly 10–25 minutes of extra render at the normal tier — acceptable for a 10–12 minute film if FX density stays around 10–20 % of runtime.
- **Remotion is the credible fallback**, not the first choice: 92 built-in effects, React Three Fiber, Skia, transitions and motion blur, but a source-available license (free ≤ 3 people, otherwise $25/seat/month or $0.01/render) and a React-shaped rewrite.

**The one-line diagnosis:** the current motion is a clean slideshow — one plane, one push, one fade. Professional motion adds **depth** (parallax, focus, perspective), **material** (paper, ink, glass, light), **punctuation** (torn-paper cuts, shader transitions, match cuts) and **weight** (anticipation, overshoot, follow-through, motion blur). More zoom is not the answer.

---

## 2 · What "professional" means for this format

Five axes, in order of impact:

1. **Camera, not scaling.** A push is not a camera move. A camera has a position, a target, a lens and a depth of field. Even a 2.5D scene with three parallax layers and a focus rack reads as "shot," not "animated slide."
2. **Depth.** Foreground/midground/background separation; a subject that occludes and is occluded; perspective that changes as the camera moves. Real 3D (Three.js) for heroes; layered 2.5D for everything else.
3. **Material truth.** Paper should tear, fold, cast shadows and catch light. Ink should bleed, pool and dry. Glass should refract. The flat-icon format is image-led; the motion should make the *image* feel physical, not decorate it.
4. **Punctuation.** Hard cuts are good. But a chapter change can be a torn-paper rip, an ink bleed, a halftone dissolve, a whip pan with motion blur, or a match cut. Transitions are grammar, not decoration.
5. **Weight and timing.** Anticipation before a move, overshoot on arrival, follow-through after, arcs instead of straight lines, and motion blur when something moves fast. This is the Disney/VFX grammar the cinematic bible already names; the current `motion.mjs` implements only a small corner of it.

**What not to do:** 3D on every still, constant camera motion, shader transitions between every scene, or template-dumping a catalog. That reads as a demo reel, not a film. The house identity — paper, ink, marker type, one continuous idea per beat — stays the spine. FX are punctuation and emphasis.

---

## 3 · What we have today

`studio/engine/motion.mjs` (`stillMotion`) is the LAW 19 implementation:

- reveal in: 0.45 s, alpha 0→1, 16 px slide, 0.955→1.0 scale;
- hold: 4.5 % Ken Burns push (and an optional letterbox pan value that is computed but not used by every caller);
- reveal out: 0.40 s, alpha→0, 10 px slide, 1.4 % pull-back;
- optional damped 2.2 px shake for 0.35 s.

It is deterministic, safe, contain-fit and cheap. It is also **one-dimensional**: every still gets the same grammar regardless of content, there is no depth, no focus, no material interaction, no transition language, and no motion blur. That is why it reads as a beginner slideshow even when the drawings are good.

The upgrade is not "more parameters in `stillMotion`." It is a **second motion layer** with its own vocabulary, selected per beat.

---

## 4 · The field

### 4.1 Engine matrix

| Engine | License / cost | Output | Real 3D | Shaders / FX | Catalog | Fit for this studio |
|---|---|---|---|---|---|---|
| **HyperFrames** (HeyGen) | **Apache-2.0**, free local render; hosted HeyGen features optional | MP4, MOV/ProRes 4444 alpha, WebM alpha, PNG sequence, GIF, HLS | **Yes** — Three.js, WebGL/WebGPU, GLTF | 20 shader transitions, WebGL/WebGPU blocks, CSS/canvas effects, motion blur | **448 blocks/components** | **Best overall.** HTML/GSAP, deterministic frame seek, alpha output, agent-friendly, free. |
| **Remotion** | Source-available; free for individuals / ≤ 3-person companies; otherwise $25/seat/mo or $0.01/render ($100/mo min) | MP4, stills; transparency via ProRes/WebM paths | Yes — `@remotion/three` (R3F) | **92 built-in effects**, transitions, motion blur, Skia | Large effects/transitions library | **Strong fallback.** Better if we want React/Skia and a mature effects API; license and rewrite cost. |
| **Three.js + R3F** | MIT | Whatever renderer you build (Chrome/WebGL) | **Yes** — the real thing | Custom GLSL, postprocessing (bloom, DOF, SSAO, chromatic aberration) | None (code) | **Custom hero shots.** Maximum control; no catalog; needs a renderer (HyperFrames can be it). |
| **GSAP** | Free for everyone (Webflow); standard license | DOM/SVG/canvas timelines | No (DOM/CSS 3D only) | Timeline, easing, MotionPath, MorphSVG, SplitText, ScrollTrigger | Plugins + community | **The timing layer** inside HyperFrames. Not a renderer by itself. |
| **Rive** | Runtime MIT; editor free | `.riv` played in canvas/WebGL | 2D + some 3D | State machines, bones, mesh deformation | Marketplace | **Emblems, characters, interactive loops.** Not a film renderer; embed in HF. |
| **Lottie** | Runtime MIT; assets may be paid | JSON vector animation | No | Shape/vector motion | Huge marketplace | **Icon loops / small accents.** Needs AE or licensed assets; not 3D. |
| **PixiJS** | MIT | WebGL 2D | 2.5D | 30+ filters (glow, displacement, shockwave, CRT, bloom) | Filters | **Fast 2.5D/ink effects.** Less applicable for true 3D. |
| **Motion Canvas / Revideo** | MIT | MP4 via browser | Limited (Revideo has Three.js) | Generator-based 2D motion | Small | **Diagrams / kinetic type.** Smaller ecosystem; no catalog depth. |
| **Manim** | MIT | MP4 (Cairo/OpenGL) | 3D scenes | Math/geometry transforms | Community | **Diagram inserts** (maps, timelines, geometry). Python, separate pipeline. |
| **Paper Shaders** | Apache-2.0 | Canvas/WebGL | No | Paper, grain, halftone, mesh gradients | Shader library | **Texture/background layer** inside HF. |
| **gl-transitions** | MIT (npm) | GLSL transitions | No | 100+ transition shaders | Library | **Raw material** for custom transitions; HF already packages the best ones. |
| **Cavalry / Jitter / Spline** | Proprietary; free tiers with export limits | MP4/PNG/Lottie | Spline: yes | Manual motion design | Templates | **Not the pipeline.** Useful for one-off assets; manual, license/export limits. |
| **Blender** | GPL | Any | **Yes** | Full 3D/lighting/simulation | Assets | **Asset creation** (GLTF props, 3D paper sets), not daily motion. |
| **VideoCrafter / AI video** | — | — | — | — | — | **Banned** by LAW 1. Not a candidate. |

### 4.2 Why HyperFrames wins on fit

- **Deterministic by contract.** It never "plays" the video; it asks "what does frame 90 look like?" with `t = frame / fps`, and forbids wall-clock/random/network during render. That is the same discipline as `timings.mjs`.
- **Real 3D, not CSS fake-3D.** Three.js scenes, GLTF models, PBR materials, fog, depth of field, camera orbits.
- **A transition bank that matches our material world:** domain warp, ridged burn, whip pan, SDF iris, ripple, gravitational lens, cinematic zoom, chromatic split, glitch, swirl, thermal distortion, flash-through-white, cross-warp morph, light leak.
- **Paper/ink blocks that look like they were made for this studio:** paper collage reveal, torn paper rip, hand-drawn boil, scribble callout, ink bleed reveal, halftone dissolve, hand-drawn boxes/arrows, marker highlight, Vox annotate.
- **Agent authoring.** HTML + `data-*` + a paused GSAP timeline is easy for an agent to generate, lint, snapshot and re-render. The CLI has `lint`, `check`, `snapshot`, `render`, `benchmark`, `doctor`.
- **Transparent output.** ProRes 4444/WebM/PNG sequence means FX can be an overlay, not only a full-frame cut.
- **Cost.** $0 for local rendering. The only paid surfaces are optional HeyGen hosted voices/cloud render.

### 4.3 Remotion: when it would win

Choose Remotion instead if:

- we want a **React component model** and the team is comfortable with it;
- we need its **92 effects** (page turn, shatter, sphere/cylinder, film burn, light leak, liquid contours, halftone, zoom blur, iris wipe) as a mature API;
- we want **`@remotion/skia`** for high-performance 2D/WebGPU drawing;
- the license is acceptable (individual / ≤ 3 people free; otherwise paid).

It is a legitimate engine. It is not a drop-in for the current Bun/canvas pipeline, and its license is a business dependency HyperFrames does not have.

---

## 5 · The effect catalog (what "wow" actually looks like)

Ratings: **Wow** 1–5 (audience impact), **Effort** S/M/L (S < 1 day, M 1–3 days, L 1–2 weeks), **Fit** = native / adapt / rare.

### A · 3D & depth

| Effect | What it does | Source | Wow | Effort | Fit | Where it fits |
|---|---|---|---|---|---|---|
| **Camera Rig Depth Stack** | 3D card stack with depth, parallax and focus shift | HF `camera-rig-depth-stack` | 5 | M | native | Artifact/print hero; chapter opener |
| **Glass Shard Title** | Glass shards fly through fog and tile into the headline | HF `glass-shard-title` | 5 | M | adapt | Chapter title (reskin to paper/ink shards) |
| **Cuboid Carousel** | Chain of bevelled cuboids rides a wave as a content carousel | HF `cuboid-carousel` | 4 | M | adapt | Roster/recap of 8–12 items |
| **Orbit Card** | A card orbits a dot sphere on Blender-grade camera motion | HF `orbit-card` | 4 | M | adapt | Single hero + supporting evidence |
| **Exploded Stack** | Isometric layer plates explode apart with labels, hold, collapse | HF `exploded-stack` | 5 | M | native | How a system/diagnosis is built; maps |
| **Extruded Logo / Type** | Beveled 3D letters flip up, light runs across the bevel | HF `extruded-logo` | 4 | M | adapt | Series title / end card (paper bevel, not chrome) |
| **Product Turntable** | Full 360° product/object turn on a plinth | HF `product-turntable` | 4 | M | adapt | Artifact/object hero (GLB or photo-on-plane) |
| **3D Paper Diorama** *(custom)* | Layered paper set with cut edges, shadows, camera fly-through | Three.js + HF | 5 | L | native | The signature "wow" for the paper world |
| **3D Emblem Turntable** *(custom)* | Chapter emblem becomes a physical disc/medallion, rim light, turn | Three.js + HF | 4 | M | native | Chapter bands, roster, end card |

### B · Paper & ink (house identity)

| Effect | What it does | Source | Wow | Effort | Fit | Where it fits |
|---|---|---|---|---|---|---|
| **Torn Paper Rip** | Fibrous tear runs across frame; paper core visible; next scene underneath | HF `torn-paper-rip` | 5 | S | native | Chapter transitions; time jumps |
| **Paper Collage Reveal** | Torn scraps flutter away to reveal the content | HF `paper-collage-reveal` | 4 | S | native | Cold open; "the evidence" reveal |
| **Ink Bleed Reveal** | Liquid ink blooms through paper, merges, resolves into a mark | HF `ink-bleed-reveal` | 5 | S | native | Maps, documents, stamps, titles |
| **Halftone Dissolve** | Scene A dissolves through a growing halftone dot field into B | HF `halftone-dissolve` | 4 | S | native | Archival photo → modern image |
| **Hand-Drawn Boil** | Hand-drawn jitter re-posed every N frames, seek-safe | HF `hw-boil` | 4 | S | native | Every hand-drawn element; replaces naive wobble |
| **Handwritten Write-On Title** | True glyph write-on in stroke order, with pen velocity | HF `hw-write-title` | 5 | S | native | Marker chapter titles |
| **Scribble Callout Circle** | Wobbled ellipse draws around a target, connector + label | HF `hw-callout-circle` | 4 | S | native | Annotations, "look here" beats |
| **Marker Highlight / Vox Annotate** | Marker stroke / keyword annotation with connector | HF `marker-highlight`, `vox-annotate` | 4 | S | native | Explainers, quotes, document close-ups |

### C · Shader & transition

| Effect | What it does | Source | Wow | Effort | Fit | Where it fits |
|---|---|---|---|---|---|---|
| **Domain Warp Dissolve** | Fractal-noise domain warping between scenes | HF `domain-warp-dissolve` | 5 | S | adapt | Surreal/history transitions; use sparingly |
| **Cinematic Zoom** | Radial zoom blur + chromatic fringing | HF `cinematic-zoom` | 4 | S | adapt | Punch-ins; "the detail" |
| **Whip Pan Cut** | Velocity-matched lateral whip with directional motion blur | HF `whip-pan-cut` | 4 | S | adapt | Fast chapter changes / comedic beats |
| **Chromatic Aberration Wipe** | Fast slide wipe with RGB split at peak | HF `chromatic-aberration-wipe` | 3 | S | rare | Modern/tech topics only |
| **Light Leak** | Warm cinematic leak + lens flare | HF `light-leak` | 4 | S | adapt | Archival/analog feel; not every cut |
| **Gravitational Lens** | Warping gravity well with chromatic aberration | HF `gravitational-lens` | 4 | S | rare | "Mind-bending" claim; one per film max |
| **Cross Warp Morph** | Noise-driven morph blending both scenes | HF `cross-warp-morph` | 4 | S | adapt | Dream/flashback transitions |
| **Film Burn / Page Turn / Shatter** | Classic optical/transition effects | Remotion `filmBurn`, `pageTurn`, `shatter` | 4 | S | adapt | If Remotion is chosen; otherwise HF equivalents |

### D · Camera & motion

| Effect | What it does | Source | Wow | Effort | Fit | Where it fits |
|---|---|---|---|---|---|---|
| **Focus Rack** | Focus shifts between two depths with blur/dimming/parallax | HF `focus-rack` | 5 | S | native | Reveal relationships; "look closer" |
| **Pull Back Reveal** | Tight detail holds, camera pulls back to reveal context | HF `pull-back-reveal` | 5 | S | native | The "oh — it's bigger" beat |
| **Parallax Device Dive** | Camera pushes through a screen/portal into layered UI | HF `parallax-device-dive` | 5 | M | adapt | Modern topics; documents as portals |
| **Camera Shake** | Nine measured handheld/telephoto/rig profiles | HF `camera-shake` | 4 | S | native | Impact accents; never on text |
| **Motion Blur** | After Effects-style shutter sampling along real trajectories | HF `motion-blur` | 4 | S | native | Every fast move; makes motion feel filmed |
| **Echo Smear** | Distance-adaptive trails behind fast elements | HF `echo-smear` | 3 | S | rare | Kinetic type accents; not every scene |
| **Drift Hold** | Subtle loop-exact rotation/scale/light sweep on a held card | HF `drift-hold` | 3 | S | native | Keep a held still alive without a push |

### E · Typography & annotation

| Effect | What it does | Source | Wow | Effort | Fit | Where it fits |
|---|---|---|---|---|---|---|
| **Headline Slam** | Heavyweight scale-down, 3-frame landing shake, drift, whip exit | HF `headline-slam` | 4 | S | adapt | Chapter titles / verdicts |
| **Kinetic Type Swap** | Fixed sentence, one masked word rolls through alternatives | HF `kinetic-type-swap` | 4 | S | native | "It was called X / Y / Z" |
| **Text Match Cut** | One line becomes another mid-move on a shared velocity peak | HF `text-match-cut` | 4 | S | native | Elegant chapter changes |
| **Shutter Slam** | Word thrown through six beats under integrated shutter blur | HF `shutter-slam` | 4 | S | adapt | One big claim per film |
| **Split-Flap Board** | Solari-style mechanical cascade to the target text | HF `split-flap-board` | 4 | S | adapt | Dates, lists, "the diagnosis was…" |
| **Marker Highlight** | Hand-drawn marker stroke over the emphasized word | HF `marker-highlight` | 4 | S | native | Quotes, definitions |
| **Vox Annotate** | Keyword marker + thin connector to a mono callout | HF `vox-annotate` | 4 | S | native | Documentary-style explainers |

### F · Data & diagram

| Effect | What it does | Source | Wow | Effort | Fit | Where it fits |
|---|---|---|---|---|---|---|
| **Animated Bar Chart** | Bars grow with labels and value counters | HF `animated-bar-chart` | 3 | S | adapt | Numbers/doses/populations |
| **Bar Chart Race** | Bars re-rank over time | HF `bar-chart-race` | 4 | M | adapt | Long-run trends |
| **Hairline Arc Gauge** | Thin circular gauge draws on while percentage counts | HF `mk-usage-arc` | 3 | S | adapt | Single statistic |
| **Hand-Drawn Flowchart** | Wobbly boxes/arrows draw on with labels | HF `hw-pipeline` | 4 | M | native | How a diagnosis/process works |
| **Real map plate (leafmap)** | Actual geography, grade-matched into the paper world | leafmap / Natural Earth / NASA | 4 | M | native | Routes, spread, migrations |

**Catalog totals (HyperFrames, 8 Dec 2026):** 448 blocks/components; 52 transition-tagged; 21 3D; 20 shader; 17 camera; 125 motion primitives; 45 typography; 43 overlay. The point is not to use 448 things — it is that the vocabulary is already built and tested.

---

## 6 · Proof of concept (rendered on this machine)

A scratch HyperFrames project (`studio/out/animation-research/hf-demo/`) was used to render catalog blocks with **009's licensed stills** as slot content. This is internal research only; nothing was added to a film.

| Shot | Source | Duration | Render | Per frame | Notes |
|---|---|---:|---:|---:|---|
| 3D glass-shard title | HF `glass-shard-title` | 5.0 s | 51 s | 0.26 s | Real Three.js/WebGL; 4.1 MB |
| **Custom 3D depth stack** | **hand-built** (CSS 3D + GSAP) | 4.0 s | 47 s | 0.39 s | House-made: 009 plate + file card + note, camera orbit + focus rack |
| **Cuboid carousel** | HF `cuboid-carousel` (Three.js) | 6.7 s | **468 s** | **6.1 s** | Real PBR geometry + contact shadows — the cost ceiling |
| Domain-warp transition | HF `domain-warp-dissolve` | 4.0 s | 54 s | 0.45 s | Shader; default demo card |
| Focus rack | HF `focus-rack` | 3.5 s | 50 s | 0.48 s | Two depth layers + blur |
| Paper collage reveal | HF `paper-collage-reveal` | 2.6 s | 69–76 s | 0.9–1.0 s | SVG filters/deckle; real still in slot |
| Torn-paper rip | HF `torn-paper-rip` | 2.4 s | 69 s | 0.8 s | Real stills A→B |
| Halftone dissolve | HF `halftone-dissolve` | 3.5 s | 139 s | 1.3 s | Slowest; canvas dot field |
| Cinematic zoom | HF `cinematic-zoom` | 4.0 s | 156 s | 1.3 s | WebGL fallback + default card |

**What the stills show:** the paper tear reveals a real historical plate and a landscape; the halftone field reads as printed ink; the focus rack has genuine depth-of-field separation; the glass-shard title is unmistakably real 3D. The **hand-built depth stack** is the most important proof: three paper planes at real Z distances, a camera orbit, a focus rack and a light sweep — built in about 40 lines of CSS 3D + GSAP, rendered at the same cost as a catalog block, and it already looks like a shot rather than a slide. The default catalog content is demo-card copy — every block needs the house's palette, paper, fonts and imagery before it ships.

**Render-speed conclusion:** most shots land at 0.26–1.3 s/frame — 60 s of FX is ~10–25 min of extra render, acceptable for a 10–12 min film. The **Three.js cuboid carousel is the outlier at 6.1 s/frame (7 m 48 s for 6.7 s)** because every frame is a full PBR render with shadow maps; at that price, real-WebGL shots must be one or two per film and under ~6 s each. This produces a clear two-tier rule:

- **Tier A — cheap depth (default):** CSS 3D layers, focus racks, paper tears, ink bleeds, halftone, motion blur. 0.3–1.3 s/frame. Use freely.
- **Tier B — real WebGL (heroes only):** Three.js glass/metal/paper-diorama shots. 2–6 s/frame. One or two per film, ≤ 6 s each, pre-rendered and cached.

That rule is the difference between a production kit and a render-time disaster.

---

## 7 · Recommended architecture

```
timings.mjs (single clock T)
        │
        ├── canvas director (Bun + @napi-rs/canvas)
        │     ├── band / emblem / captions / type
        │     ├── paper world / stills / prints
        │     └── drawFxFrame(ctx, T, shot)  ← new
        │
        ├── FX plan (per project): fx-plan.mjs
        │     └── { id, start, end, mode, composition, vars }
        │
        ├── HyperFrames FX renderer (new)
        │     ├── vendored blocks / custom Three.js scenes
        │     ├── 1920×1080 or 1920×877, 30 fps, deterministic
        │     └── MP4 / PNG sequence / ProRes 4444 alpha
        │
        └── audio.mjs (unchanged) → build.mjs → publish
```

### 7.1 Integration modes

1. **Stage insert (default).** Render a 1920×877 opaque clip for the black stage. The canvas draws the band/emblem/text on top, and `drawFxFrame` paints the FX frame in the stage region. No alpha needed; perfect for the flat-icon format.
2. **Full-frame insert.** Render 1920×1080 and let it replace the whole frame for 3–10 s (opening title, chapter interlude, end card). Band/text are baked into the composition with the project's fonts.
3. **Alpha overlay (later).** ProRes 4444/WebM/PNG sequence for short accents (3D emblem, marker annotation, light leak) composited over the canvas with `source-over`. Use sparingly; alpha output is slower.

### 7.2 Rendering and caching

- `bun build.mjs --fx` renders only missing/changed FX shots; `--fx-only` for iteration.
- Cache key = hash(composition source + variables + assets + HF version + font set). A re-render of an unchanged shot is a no-op.
- Convert each FX clip to a **JPEG sequence** (q≈92) at the target size for the canvas compositor; load frames with a small LRU cache. A 5 s shot is ~150 frames / ~20–30 MB, not a 1 GB RGBA buffer.
- For full-frame inserts, keep the MP4 and re-encode to the film's exact settings; concat only after probing (LAW 3).
- Pin `hyperframes` to an exact version and **vendor** the blocks we use under `studio/engine/fx/blocks/`; never fetch the catalog at render time.

### 7.3 House FX kit (the important part)

Do **not** let HyperFrames' default look define the film. Build a small, opinionated kit:

- `fx-tokens.css`: house palette, paper cream, ink black, accent red/blue, grain, vignette.
- House fonts embedded via `@font-face` (Mukta ExtraBold / Tiro for Hindi; display/serif for English) and checked with `font-check`.
- Paper textures, deckle edges, fiber grain, ink bleed, halftone dots — all from the existing asset library or generated in-code.
- A `paper-3d` Three.js scene: layered planes with cut edges, contact shadows, a slow camera rail, and a paper-fiber normal map.
- A `marker-title` composition: hand-drawn write-on + boil + underline, timed to the VO word.
- A `plate-depth` composition: a licensed still cut into 3–5 layers (foreground/mid/background) with a parallax camera and focus rack. This is the workhorse for "every image is doing something."
- A `transition` pack: torn paper, ink bleed, halftone, domain warp, whip pan, light leak — each 0.6–2.4 s, with a documented use case and a "do not use more than N times per film" note.

### 7.4 QC additions

- Still at FX entry / mid / exit; check the frame matches the intended composition and the safe areas (LAW 4).
- Frame-accuracy diff: render the same FX shot twice; require identical frames (determinism).
- Font check on every FX composition that contains text (LAW 20).
- Credit/license grep on the FX HTML and rendered stills (LAW 16).
- Motion-blur/ghosting check at 4× crops; no text smearing.
- Render-time budget per shot; fail the build if an FX shot exceeds its budget by > 2× (catches accidental heavy filters).

---

## 8 · What we deliberately reject

- **AI video / AI images / AI voices / AI music** — banned by LAW 1. VideoCrafter, Sora-style generators, AI upscalers that invent detail: no.
- **A full migration to HyperFrames or Remotion right now.** The current clock, VO, SRT, QC and safe-area system is the film's spine. A rewrite would put 010 at risk for a motion upgrade that can be added incrementally.
- **Template dumping.** A catalog block is raw material. Every block must be reskinned to the house palette, paper, fonts and timing, or it reads as a stock template.
- **3D on every beat.** Depth is a tool for heroes and transitions. Constant 3D is exhausting and expensive.
- **Proprietary manual tools as the pipeline** (Cavalry/Jitter/Spline). They can produce one-off assets, but they break the code-first, deterministic, agent-renderable workflow.
- **On-frame credits/watermarks.** Any catalog asset with baked-in branding is rejected or rebuilt (LAW 16).

---

## 9 · Pilot plan (1 week, 3 shots, 15 s)

**Goal:** prove a visible step-change, not a full film.

1. **Cold open (6 s):** 3D paper depth stack with a licensed artifact still, camera push/orbit, ink-bleed title. Uses `camera-rig-depth-stack` + `ink-bleed-reveal` + custom Three.js paper layers.
2. **Chapter transition (2.4 s):** torn-paper rip between two licensed stills, with a marker chapter title landing after the tear.
3. **Artifact hero (5 s):** focus rack between a foreground print and a background document, with a 3D emblem turntable in the corner.

**Deliverables:**
- 15 s 1920×1080 30 fps MP4, silent, with the band/stage geometry.
- Side-by-side with the current `stillMotion` version of the same 15 s.
- A still sheet at entry/mid/exit.
- A render-time report and a determinism check (two renders, frame diff).
- A short note: what felt premium, what felt like a template, what to keep.

**Success gate:** a viewer who knows the channel should say "that's a different level" without being told what changed. If the answer is "it's busier," the pilot failed; simplify and try again.

**If HyperFrames fails the gate:** try Remotion + `@remotion/three` + `@remotion/skia` for the same three shots. The architecture is engine-agnostic; only the FX renderer changes.

---

## 10 · Risks & mitigations

| Risk | Mitigation |
|---|---|
| Render time balloons | FX density cap (10–20 % of runtime); cache; budget per shot; heavy blocks only for heroes |
| Headless WebGL/WebGPU is slow or flaky on Windows | `--browser-gpu` works here; fall back to software for heavy blocks; test each block once; prefer CSS/SVG/canvas effects for simple moves |
| Visual identity drifts to "tech demo" | House FX kit + mandatory reskin + still QC; paper/ink first, glass/neon rare |
| Determinism breaks | Pin HF version; no `Math.random`/`Date.now`/network; seed everything; double-render diff |
| Fonts/tofu | Embed fonts, `font-check`, scale-4 crops, HF lint |
| Licensing/credits | Apache-2.0 code; check each block's assets; add credits CSV rows; no on-frame credits |
| Complexity/maintenance | Vendor only the blocks used; keep FX optional per beat; `stillMotion` remains the fallback |
| Schedule | Pilot first; productionize only after the gate; +20–30 % schedule for 10–15 % FX runtime |

---

## 11 · Cost & timeline

- **Tools:** $0 (HyperFrames Apache-2.0, GSAP free, Three.js MIT, FFmpeg, Node). Optional Remotion license only if chosen.
- **Spike:** 3–5 days (setup, 3 shots, integration test, render benchmark).
- **Production kit:** 2–3 weeks (tokens, 8–12 compositions, cache, QC, docs).
- **Per film:** +20–30 % schedule for 10–15 % FX runtime; +15–40 min render.
- **Hardware:** current 12-core / 15 GB machine is adequate; a discrete GPU would help WebGL capture but is not required.

---

## 12 · Decision needed

1. **Architecture:** approve the hybrid (canvas director + HyperFrames FX unit), or do a full migration to HyperFrames/Remotion?
2. **Pilot shots:** the three above, or different beats?
3. **FX density:** 10 % (heroes only), 25 % (heroes + transitions), or 50 % (motion-graphics-led)?
4. **Custom 3D:** invest in the paper diorama / plate-depth workhorse, or start with reskinned catalog blocks?
5. **Timeline:** 1-week pilot, or go straight to the 2–3-week production kit?

**Recommended:** approve the 1-week pilot with the three shots, at ~15 % FX density, and decide after the side-by-side.

---

## 13 · Sources

**HyperFrames**
- Repo / license: https://github.com/heygen-com/hyperframes (Apache-2.0)
- Docs: https://hyperframes.heygen.com/
- Determinism: https://hyperframes.heygen.com/concepts/determinism
- CLI / render formats: https://hyperframes.heygen.com/packages/cli
- Catalog: https://hyperframes.heygen.com/catalog
- Shader transitions: https://hyperframes.heygen.com/catalog/blocks/domain-warp-dissolve (and siblings)
- Showcase films: https://static.heygen.ai/hyperframes-oss/readme/2026-11/films/flat-cartoon-explainer-v1.mp4, `3d-type-v1.mp4`, `cartoon-frameys-launch-one-take-v1.mp4`
- npm: https://www.npmjs.com/package/hyperframes

**Remotion**
- License & pricing: https://www.remotion.dev/docs/license/pricing
- Effects library: https://www.remotion.dev/effects
- Transitions: https://www.remotion.dev/docs/transitions
- Motion blur: https://www.remotion.dev/docs/motion-blur
- Three.js: https://www.remotion.dev/docs/three
- Skia: https://www.remotion.dev/docs/skia

**Libraries**
- GSAP: https://gsap.com/ (free for everyone)
- Three.js: https://threejs.org/
- React Three Fiber: https://docs.pmnd.rs/react-three-fiber
- Rive: https://rive.app/ (runtime MIT)
- Lottie: https://airbnb.io/lottie/
- PixiJS: https://pixijs.com/
- Paper Shaders: https://paper.design/shaders
- gl-transitions: https://gl-transitions.com/
- Motion Canvas: https://motioncanvas.io/
- Revideo: https://re.video/
- Manim: https://www.manim.community/
- Theatre.js: https://www.theatrejs.com/

**Craft**
- The studio's cinematic bible: `.agents/skills/cinematic-motion-graphics/SKILL.md`
- Flat-icon format spec: `.agents/skills/flat-explainer-format/SKILL.md` and `studio/REFERENCE-SPEC.md`

---

*Research only. No production files were modified. The demo project and clips live under `studio/out/animation-research/` (scratch, not part of the published film).*

---

## 14 - Decision and implementation (Dec 2026)

**Decision: hybrid, canvas-first.** A full migration to HyperFrames was rejected
on measured cost: the canvas renderer produced 120 frames in 3.9 s (including
x264) while HyperFrames rendered 60 frames in 47 s (~24x slower, ~3.5 h for a
9-minute film) and would have risked font/layout/clock drift. The canvas stays
the canonical director and renderer.

**What shipped (LAW 22 / studio/engine/motion.mjs v2):**
- Structure-driven planner: `planShot()` + `buildStillTimeline()` + `shotState()`.
- Preset bank: `settle`, `push`, `drift`, `iris`, `wipe`, `curtain`, `tear`,
  `tilt`, `rack` (one rotating signature per chapter, one rack per chapter,
  push/drift alternating, settle close; signature density 20% on 009).
- Full-information contract: contain-fit, scale <= 1.0, drift clamped to actual
  letterbox slack, subject-first reveals, no static still.
- Hard-cut handoff: outgoing plate holds full opacity to the cut, incoming plate
  is opaque on frame 1 (reveal supplies motion). No black dip, no cross-fade
  double exposure. This removed 44 black-gap dips per film from the old grammar.
- Numeric gate: `bun studio/tools/motion-audit.mjs --project studio/projects/<slug>`
  prints `MOTION AUDIT OK` (55 stills / 43 transitions / 0 fails for 009).

**HyperFrames role (Tier B only):** `studio/engine/fx.mjs` loads pre-rendered FX
frame sequences for rare hero flourishes (<= 2/film, <= 1.2 s each). It never
owns typography, band, roster, emblems, clock, captions or end cards. The
HyperFrames CLI/research bench remains under `studio/out/animation-research/`.

**Film 009 rebuilt:** `studio/projects/009-obsolete-mental-disorders/world.mjs`
now uses the v2 grammar; motion plan recorded at `out/motion-plan.txt`; QC
stills rendered for curtain/push/rack/drift/settle/wipe/tear/tilt/iris and
cut-handoff frames. The flat-icon format, band, roster, end card, CTA, clock
and captions are unchanged.

**Docs/laws updated:** `studio/MOTION-GRAMMAR.md`, AGENTS LAW 19/22, flat-explainer
skill, cinematic-motion-graphics skill, opuscar-video-studio skill, README, and
the project template. Future image-led films inherit the grammar by default.
