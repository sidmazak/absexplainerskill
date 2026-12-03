# XYZ Explainer — Channel, Editorial, Research & Production Bible

**Document type:** Master channel specification and reusable coding-agent operating brief  
**Version:** 1.0  
**Status:** Foundational / reusable  
**Channel name:** XYZ Explainer  
**Primary reference:** User-supplied video, *Every FORBIDDEN Religious Language Explained in 15 Minutes* (15:04, 256×144, 30 fps, H.264/AAC), plus its supplied transcript.  
**Primary purpose:** Give any capable research-and-production coding agent one authoritative document for ideating, researching, scripting, sourcing, designing, rendering, checking and packaging original XYZ Explainer videos.

> **Important:** This is a format and editorial-system reference, not a request to copy the original creator's scripts, images, wording, icons, identity, thumbnails or exact episode topics. Reproduce the high-level visual grammar; create a distinct channel.

---

## Channel position & format (2026 reset)

> **Authority note.** This section is the current, binding specification for XYZ Explainer's niche, titles, runtime and on-screen format. Where older parts of this bible conflict — especially the broad "documentary / history of human ideas" framing in §0–§1, the 12–16-minute target in §6.2, and the title/thumbnail patterns in §14 — **this section wins.** The editorial pillars in §1.3, the narration voice in §3, the research protocol in §8, the rights rules in §9 and the QA gates in §15 remain fully in force. See the supersession table at the end of this section.

### Positioning

**XYZ Explainer explains obscure systems, suppressed knowledge and strange histories — as a flat icon-and-still infographic essay.**

We are close to the reference channel "*abc explainer*" (UCJuCP8oBgs_IpX3COfSfTyA) in **format and curiosity**, not in subject or wording. The reference has 235 videos: 233/235 titles begin with "Every", 231 contain "Explained", 166 say "in N Minutes", ~70 lean on forbidden/dark/hidden/secret/buried/lost/strange/mysterious framing, median runtime ~961 s (~16 min), and its niche is almost entirely esoteric/forbidden religious history, apocrypha, heretical sects and occult figures. We borrow the **interface grammar** (icon-grid opener, chapter title band, one still, captions, simple cuts). We do **not** borrow its religious-only niche, its "forbidden/banned/secret" framing habit, its exact title strings or its icons. Our subject centre is wider and more secular: systems and records that were forgotten, suppressed, mistranslated or never widely known — scripts, machines, measurements, maps, hoaxes, patents, protocols and odd histories.

Corrective context for the reset: our channel (UCpd9BcwKZMt6qdARAY8gzvA) has effectively one 11-second video and no established niche. The user's directive is "we are not the exact copy of it but we are close" and "our content ideas aren't proper — rethink everything." This section is that rethink. Existing ideas are not treated as a settled plan.

### Content pillars (format era)

1. **Forgotten scripts & languages** — writing systems, ciphers, constructed languages, alphabets nobody adopted, undeciphered notations. This is the one pillar that can brush the reference's territory; our angle is always the *system and its mechanics*, never theology.
2. **Lost & suppressed technologies** — abandoned machines, forgotten engineering, suppressed inventions, protocols and standards that lost the standards war.
3. **Suppressed & misfiled records** — archives, catalogues, erasures, rediscoveries, disputed documents, "lost" editions that turn out to be mislabelled.
4. **Odd inventions & strange histories** — peculiar devices, failed utopias, eccentric measurements, one-off institutions, forgotten controversies.
5. **Esoteric history without the sermon** — occult-adjacent objects, manuscripts and figures treated strictly as historical artefacts and claims; no devotional framing, no "hidden truth" posturing.

Religion may appear as evidence or context, but the channel is **not religion-led**. No episode is built around a sacred text, deity or faith claim as its central subject. The wider editorial pillars in §1.3 still govern *how* we think about a subject; the pillars above govern *what we greenlight*.

### Title formula

Use one of these two house formulas (evidence must support every word):

- **"Every [adjective] [category] You've Never Heard Of Explained"** — e.g. *Every Forgotten Alphabet You've Never Heard Of Explained*
- **"The [object] That [surprising verb] — Explained in N Minutes"** — e.g. *The Alphabet That Outdated Its Own Inventor — Explained in 15 Minutes*

Rules: keep "Explained" (or "Explained in N Minutes") as the stable suffix; avoid the reference's forbidden/dark/hidden/secret/buried/lost/strange/mysterious cluster unless the evidence genuinely supports that word; "N Minutes" must match the real runtime (±1 min). Ten worked examples live in `studio/projects/004-nko-alphabet/CONTENT-STRATEGY.md`.

### List-collection rule (hard)

Whenever a title uses house formula A — **"Every [adjective] [category] You've Never Heard Of Explained"** — the episode must deliver an actual **collection** of roughly **8–12 distinct items in that category**, not a single-subject essay wearing a plural headline. Every item must:

- be a genuinely distinct named item — not ten variations of one mechanism, ten "types" of the same thing, or ten aliases for a single case;
- carry **its own chapter title and its own chapter emblem** in the header band (§5.2), so the opener's icon grid previews the real roster;
- get **its own centred licensed still** on the black stage (§5.3), its own claim-ledger rows (§8.5) and its own credits-CSV row (LAW 1/9);
- serve **one larger question**, stated in the framing chapter and answered in the synthesis. The collection is evidence for that question, never a bare countdown.

This is the house implementation of the reference's ten-topic structure — §4.3 records the reference's ten named topics, each paired with an emblem — and of the **"numbered deep dive"** format in §6.1. We borrow the *structure*, not the reference's items, wording, icons or certainty: our emblems are newly drawn, our stills are licensed, and each claim survives the ledger. A title that promises "Every …" over a single subject fails LAW 15 (title/thumbnail fidelity) and is rejected at the originality gate above.

**Current status:** episode **004** — *Every Forgotten Alphabet You've Never Heard Of Explained* — is being **rebuilt** to this rule. Its earlier single-script cut (N'Ko only, 12:19) is **superseded**. The rebuilt episode carries ten distinct scripts/alphabets, with **N'Ko as one entry among ten**, all serving one larger question: *why do people invent new writing systems when one already exists, and what decides whether anyone uses them?* The ten-entry roster, angles and research statuses are in `studio/projects/004-nko-alphabet/CONTENT-STRATEGY.md` → "004 rebuild as a list collection", and the concepts are logged in `idea-ledger.json`.

### Runtime & episode structure

- **Runtime: 12–20 minutes.** Default 14–17. Never pad a thin subject; never cut necessary context to hit a number. Runtime is set by the final VO (LAW 2).
- **Episode structure (flat icon-and-still essay):**
  1. **Icon-grid opener** — a 2×5 grid of flat circular-icon cards on white, each labelled with the chapter it introduces. Own icons, own palette; no reference-channel glyphs.
  2. **8–12 chapter cards** — each: a white title band (**18.75% of frame height**, 203 px at 1080) with a chapter title in a **licensed marker font** (≈108 px) and **one flat circular chapter icon** (D=128 at cy=128, same vertical centre as title, 11px bottom padding, LAW 4 compliant) at the right of the band; below it a pure-black stage holding **one image at a time**, scaled to **fill the full stage height** (877 px at 1080, width by aspect, centred, flush to the bottom edge), no border/shadow, original aspect ratio preserved, gentle Ken Burns ≤5%. A chapter carries **7–9 stills of 8–14 s**, hard-cut on VO units, while the band stays fixed. **The stage stays image-led: no baked-in narration captions.** The on-stage frame carries only the chapter band, one image and at most one short annotation (a date, name or two-word label). Narration captions ship as an **SRT sidecar / CC track for accessibility only** (§5.4). Hard cuts between chapters; no kinetic effects, no continuous paper rail, no grain/vignette. A **2×5 roster card** reappears for 1.5–2.2 s at each chapter start with the current item highlighted.
  3. **Clean end card** — title and one question only (plus a single honesty line where needed). No sources block, no credit text (LAW 16).
- **Canvas:** **1920×1080 (16:9) quality master**, 30 fps, Rec.709; header band ~18–19% of frame height (§5.1). Never author at 1280×720 and upscale. (The 21:9 paper-world boards used by projects 003/004 are legacy; new-format films are 16:9. Engine laws — LAW 1/3/4/9/16 — still bind; LAW 10's varied-transit rule applies only to films that actually use camera transits, and cut-based chapters have no transit to vary.)
- **Sourcing:** browser-first discovery (Google Images, Pinterest and other image sites via the in-app browser) is permitted, but search thumbnails and pins are **discovery only** — trace to the original source page, verify a licence permitting our use, download the licensed original, grade-match, add the credits-CSV row and attribute off-frame. An unverifiable licence means reject the asset. No watermarked stock, ever.
- **Citations, credits and source links live off-frame** in `assets/assets-credits.csv` and the video description only (LAW 16). The repo's flat-explainer-format skill is the binding craft manual for this profile.

### Originality gate (hard)

Before greenlighting, an episode must clear **all** of:

1. **Substantive-gap check:** search YouTube for the exact subject and title formula; no existing video with substantive coverage of the same thesis, examples and structure. "Different title" is not enough.
2. **Non-overlap with the reference:** the topic must not be one of the reference channel's ~235 already-covered religion/apocrypha episodes, and must not use its title wording.
3. **Claim ledger green:** every factual line traced per §8; unverifiable claims cut, hedged or flagged — never shipped as fact.
4. **Asset-legality check:** ≥1 real licensed external asset in-frame per film (LAW 9), credits CSV row for every asset/music/font, zero on-frame credit text (LAW 16), no AI-generated media (LAW 1).
5. **Ledger check:** distinct from the last 12 greenlit ideas (§7.3) and logged in the idea ledger with status `unchecked` → `checked`.

### Supersession table

| Old passage | Status under 2026 reset |
|---|---|
| §0 "documentary/explainer channel… strange ideas" | Superseded as a *format* descriptor by the flat icon-and-still essay above; its intellectual-honesty rules still apply |
| §1.1 broad "history of human ideas" umbrella | Narrowed to obscure systems / suppressed knowledge / strange histories, explicitly **not religion-led** |
| §1.3 pillar 3 (mythology/religion/sacred traditions) | Retained as context only; demoted from flagship pillar — no religion-led episodes |
| §6.2 "12–16 minutes" | Superseded by **12–20 minutes** (default 14–17) |
| §6.3 ~15-minute timing map | Superseded by the icon-grid → 8–12 cards → end-card template above (kept as an optional variant) |
| §14.1 title patterns, §14.2 thumbnail guidance | Superseded by the house title formula and flat-icon-grid thumbnail grammar (see CONTENT-STRATEGY.md) |
| §5 / §12 Remotion stack suggestion | Legacy recommendation; the studio's Bun + canvas + ffmpeg engine is the implementation of record |

---

## 0. The non-negotiable brief

XYZ Explainer is a curiosity-first documentary/explainer channel about the strange, consequential and often overlooked ideas humans have created, inherited, believed, argued over, hidden, misunderstood or tried to explain.

> **2026 reset note:** "documentary/explainer" is no longer a *format* descriptor — the format is the flat icon-and-still infographic essay defined in the reset section above. The intellectual-honesty principle in this paragraph still stands.

Its subject range is deliberately interdisciplinary. History can lead into language; language can lead into philosophy; philosophy can lead into psychology; a religious text can lead into political history; an obscure symbol can lead into mathematics, art, astronomy or modern internet culture. The channel must not become a narrow “occult facts” channel, a religion-only channel, a listicle farm or a generic history channel.

**The channel promise:** Take an intriguing question, find the strongest available evidence, connect it to a wider human idea, and explain it in a way that is entertaining, memorable and intellectually honest.

**The narration personality:** Smart, conversational, dryly sarcastic, playful, slightly irreverent and recognizably contemporary — with a Gen Z sensibility. The humour belongs primarily in the writing and voiceover, not in turning the whole visual system into memes. The narrator should sound like a well-read friend who has opened one historical rabbit hole too many, not like an academic reading a paper and not like someone desperately inserting slang into every sentence.

**The visual signature:** A persistent white chapter strip above a black visual stage; chapter title and a small identifying emblem in the strip; carefully selected archival or explanatory images presented one at a time in the centre of the stage. The simplicity is intentional. The evidence and narration carry the episode.

**The production principle:** Research first. Script second. Visual plan third. Render only after the claims, sources, timing and assets are organized. Never generate a visually impressive video around a weak or invented factual premise.

---

## 1. Channel positioning and niche

### 1.1 Final niche statement

**XYZ Explainer is an interdisciplinary “history of human ideas” explainer channel: forgotten history, language, mythology, religion, philosophy, symbols, esoteric traditions, psychology, science and culture — connected by unusual questions and told with evidence-led, sarcastic, accessible narration.**

> **2026 reset note:** this umbrella is **narrowed** by the reset section above to *obscure systems, suppressed knowledge and strange histories* and is explicitly **not religion-led**. Keep the interdisciplinary method; drop the religion-led reading of this line.

This is a broad umbrella with a coherent editorial centre. The organising idea is not a single academic subject. It is the recurring question:

> **What is the story behind this strange idea — and what does it reveal about people, power, belief, language or the world?**

A topic is eligible when it has at least one strong connection to the channel's centre: a fascinating historical record, a contested belief, an unusual human practice, an idea with philosophical consequences, a symbol or language with a traceable history, a piece of misunderstood science, or a revealing connection between past and present.

### 1.2 What the channel is — and is not

| XYZ Explainer is | XYZ Explainer is not |
|---|---|
| Interdisciplinary and evidence-led | Locked to one subject or era |
| Curious about fringe claims without automatically believing them | A conspiracy channel presenting speculation as fact |
| Funny without being careless | A meme compilation with narration attached |
| Interested in religion, mythology and esotericism as human traditions and historical subjects | A channel preaching for or against a faith |
| Comfortable with philosophy and difficult questions | A lecture that assumes specialist knowledge |
| Visually archival, clear and restrained | A random slideshow of unrelated stock images |
| Willing to say “we do not know” | Forced certainty for dramatic effect |

### 1.3 Editorial pillars

Use these as flexible topic territories, not quotas or walls. One episode may cross several pillars.

1. **Forgotten and strange history** — overlooked people, institutions, events, inventions, rituals, historical misunderstandings, lost texts and unusual social practices.
2. **Language, writing and communication** — invented languages, scripts, etymology, translation, naming, secret codes, rhetoric, oral traditions and the limits of language.
3. **Mythology, religion and sacred traditions** — myths, religious history, ritual, textual interpretation, cosmologies, sacred symbols and the history of belief. Cover traditions respectfully and distinguish insider belief from external historical evidence.
4. **Philosophy and the big questions** — identity, consciousness, knowledge, morality, time, reality, freedom, meaning, logic and the nature of truth.
5. **Symbols, esotericism and intellectual subcultures** — alchemy, Kabbalah, Hermeticism, occult manuscripts, initiatory groups, historical magical practices, sacred geometry and symbolism. Treat magical or supernatural efficacy as a claim unless evidence supports it.
6. **Psychology and human behaviour** — memory, perception, belief, persuasion, group identity, ritual, language and cognitive biases. Do not turn limited studies into universal claims.
7. **Science, technology and the bizarre** — historical science, astronomy, mathematics, early technologies, misunderstood discoveries and unusual phenomena. Bring in specialist expertise when needed.
8. **Culture and modern parallels** — how old ideas survive in modern media, politics, internet culture, language, aesthetics, institutions and everyday behaviour.

### 1.4 The channel's distinctive editorial angle

Do not merely explain *what* something is. Aim to explain at least one of the following:

- Why did people create or believe it?
- What problem did it claim to solve?
- Who gained authority, identity, status or protection from it?
- What did it mean in its original context?
- How did later generations reinterpret it?
- What is documented, what is disputed and what is mythology?
- What does it reveal about how humans think?
- What modern assumption does it challenge?

A good XYZ Explainer episode often begins with an unusual historical object, phrase, text, claim or practice, then opens into a larger question about humanity.

---

## 2. Audience and editorial contract

### 2.1 Intended audience

Curious general viewers who enjoy learning something unusual without needing an academic background. They may be interested in history, mythology, philosophy, psychology, language, culture, science, mysteries or internet rabbit holes. Do not assume every viewer shares the same religion, politics, education or worldview.

### 2.2 What every episode owes the viewer

By the end of a video, the viewer should have:

1. A clear answer to the episode's central question, even when the answer is “the evidence is inconclusive.”
2. At least three genuinely useful facts, distinctions or historical details.
3. A sense of why the subject matters beyond being weird.
4. A clear separation between evidence, interpretation, tradition and speculation.
5. A memorable final thought that follows from the episode rather than a generic motivational quote.

### 2.3 Editorial integrity

- Never invent a historical quotation, document, event, institution, etymology, archaeological discovery, scientific result or scholarly consensus.
- Do not state “historians agree,” “scientists proved,” “ancient people knew,” “it was forbidden,” “it was suppressed” or “the truth was hidden” without evidence that supports that exact statement.
- Avoid presenting a tradition's own sacred narrative as independently verified history. Explain it as “according to the text/tradition” where appropriate.
- Avoid treating all members of a religious, cultural or philosophical community as having one view.
- Do not use “mystery” to disguise a lack of research. An unresolved question should be labelled unresolved.
- If a claim is disputed, show the disagreement fairly and explain what evidence each side uses.
- Never create false balance between a well-supported conclusion and an unsupported claim. Give the evidence proportionate weight.

---

## 3. Narration voice: sarcastic, humorous, Gen Z — but intelligent

**This section governs the spoken script and voiceover. It does not require the on-screen design to look like social media or a meme page.**

### 3.1 Voice definition

The narrator is:

- **Conversational:** uses everyday English, clear sentences and direct explanations.
- **Dryly sarcastic:** notices absurdity, contradiction, overconfidence and the occasional spectacularly human decision.
- **Gen Z-aware:** understands current internet culture and can use a contemporary analogy when it genuinely clarifies something.
- **Intellectually curious:** treats the subject as worth understanding, not merely worth mocking.
- **Self-aware:** can acknowledge when a claim sounds ridiculous while still checking whether the sources support it.
- **Evidence-led:** jokes never replace a fact, and a joke must not make an uncertain statement sound certain.

Aim for a balance of roughly **70% clear explanation, 20% personality/humour and 10% dramatic emphasis or reflective commentary**. These are writing guidelines, not mathematical quotas. A serious passage may contain no joke; a lighter transition may contain two.

### 3.2 How the humour should work

Use:

- Dry understatement: “That is, admittedly, a fairly ambitious interpretation of a vocabulary list.”
- Modern analogy: compare a historical communication system to a password, compression format, group chat, operating system or software interface — but make clear when the comparison is only an analogy.
- Comic contrast: the gap between an enormous claim and the modest surviving evidence.
- Light narrator commentary: “Humanity saw a perfectly usable language and apparently decided it needed a secret premium edition.”
- Occasional callbacks: return to a joke or question introduced earlier, but do not force a running gag.
- Brief absurdity: one unexpected line that releases tension before returning to the explanation.

Avoid:

- Slang in every paragraph. “Bro,” “rizz,” “cooked,” “low-key,” “no cap,” “NPC” and similar expressions should be rare, natural and never used as a substitute for a joke.
- Generic YouTube hype: “You won't believe what happened next,” “This will blow your mind,” “the shocking truth,” “they don't want you to know.”
- Endless sarcastic asides that make the script hard to follow.
- Mocking a person's faith, ethnicity, language, disability, trauma or sincere identity.
- Treating historical people as stupid because they lacked modern knowledge.
- Making jokes at the expense of victims, oppressed groups or people harmed by an institution.
- Meme references that will age quickly or that the viewer needs to understand the main point.

### 3.3 The rule for sensitive subjects

Aim the joke at **bad reasoning, institutional contradictions, human vanity, power games, exaggerated claims, historical irony or the narrator's own confusion** — not at people for belonging to a belief system.

When discussing religion, ritual, sacred language or living traditions:

- Explain the tradition in its own terms before critiquing an interpretation.
- Distinguish insiders' beliefs from outside academic descriptions.
- Avoid “primitive,” “crazy,” “cultish” or similar labels unless directly quoting and contextualising a source.
- Do not imply that a belief is silly simply because it is unfamiliar.
- Keep jokes away from sacred figures or practices where the humour would undermine fair explanation. The narrator can be irreverent about the research process or the scale of a claim instead.

### 3.4 Sample narration voice

**Target voice:**

> “Some people learn a language to order coffee. Other people looked at ordinary human speech and thought, ‘Interesting. But what if I could use words to communicate with angels, alter reality, or unlock the universe?’ Ambition: excellent. Evidence: let's investigate.”

> “The surviving manuscript is real. The interpretation attached to it is a separate question. And that distinction is doing a frankly heroic amount of work here.”

> “So, was this a secret language? Sort of. Was it a complete language with its own grammar? Not necessarily. The internet would like one dramatic answer. The manuscript, inconveniently, has nuance.”

**Too forced — do not write like this:**

> “Bro, this ancient language was so OP, the entire universe got cooked, and the scholars were not ready.”

**Too dry — also avoid:**

> “The corpus consists of a set of lexical entries whose historical and theological significance has been the subject of scholarly discourse.”

The target sits between these extremes: accurate, vivid, concise and funny.

### 3.5 Script editing test

For every paragraph, ask:

1. Does the viewer learn something concrete?
2. Is the sentence easy to say aloud?
3. Is the humour natural, or is it trying too hard?
4. Does the line imply more certainty than the research supports?
5. Can a shorter phrase communicate the same idea?
6. Is the joke respectful in this context?

Read the script aloud, or use the selected voice engine, before approval. If the sentence is awkward to speak, rewrite it.

---

## 4. Reference video: observed visual format

### 4.1 Technical facts from the supplied file

| Property | Observed value |
|---|---|
| Duration | 904.03 seconds (15:04) |
| Frame size | 256 × 144 pixels |
| Aspect ratio | 16:9 |
| Video codec | H.264 |
| Frame rate | 30 fps |
| Audio codec | AAC, 44.1 kHz, stereo |

The uploaded reference is a very low-resolution copy. It is sufficient to identify layout, chapter structure and broad visual pacing; it is **not** a reliable basis for measuring fine typography, image detail, exact colour values, original source quality or subtle transition curves. Do not copy its 144p quality. XYZ Explainer should render at 1080p minimum.

### 4.2 The frame's two-zone composition

The sampled frames show a consistent two-zone layout:

**A. Top chapter strip**

- Full-width white horizontal band.
- Approximately 27 pixels of a 144-pixel frame in the sampled frame — about **18.75% of total frame height**.
- Current chapter title in dark, rounded/handwritten-looking display lettering.
- A small chapter-specific symbol/emblem near the far right.
- The chapter title and emblem remain stable while the image sequence for that chapter changes.
- The band is clean and uncluttered. It does not behave like a full-screen title card.

**B. Main visual stage**

- Occupies the remaining roughly **81.25%** of the frame.
- Predominantly black or near-black.
- Shows one main historical image, manuscript, illustration, chart, object or other visual at a time.
- Main image is generally centred and scaled to fit, not stretched to fill the entire screen.
- Portrait, landscape and square images are all used. The original aspect ratio is retained, leaving negative space around the asset.
- Some later material shows a subtle, low-contrast patterned background; it must remain subordinate to the image.

**Important distinction:** The white strip is at the top of the frame. The apparent repeated bands in a contact sheet were separate sampled frames touching each other, not an additional footer in every frame. A normal reference-style frame has one top strip and one black main stage.

### 4.3 Chapter labels and sequence observed

The reference presents ten named topics, each associated with a symbol in the strip:

1. The Adamic Language
2. Enochian
3. Lingua Ignota
4. Glossolalia
5. Reformed Egyptian
6. Sandhya Bhasha
7. Balay Balan
8. The Language of the Birds
9. Senzar
10. Angelic Alphabets

The ten-part organization is an important structural feature of this particular episode. It does **not** mean every XYZ Explainer video must have ten chapters or cover these same subjects. Use a chapter count that serves the story. A “10 things explained” episode can use ten entries; a philosophical investigation may need five movements; a biography may need a chronological act structure. **However, a title using house formula A ("Every … You've Never Heard Of Explained") is now bound by the list-collection rule in the 2026 reset section: 8–12 distinct items, each with its own chapter title and emblem, all serving one larger question.** Never reuse the reference's ten subjects or its title wording.

### 4.4 Visual material used in the reference

The sampled frames show a variety of source-image types:

- Manuscript pages and book spreads.
- Historical or religious illustrations.
- Alphabet, script and symbol charts.
- Artefacts and object photographs.
- Paintings and portraits.
- Historical sites or contextual imagery.
- Diagrams and explanatory images.
- Book covers or reproductions of printed works.

The assets are generally presented plainly. The video does not depend on elaborate 3D scenes, constant kinetic typography or continuous character animation. Its visual interest is primarily documentary: the viewer sees relevant material while the narrator explains it.

### 4.5 What is observed versus what is recommended

| Point | Status |
|---|---|
| 16:9 frame | Directly observed |
| White top strip | Directly observed |
| Chapter title and right-side emblem | Directly observed |
| Black main stage | Directly observed |
| Centred, fit-to-frame source visuals | Directly observed in sampled frames |
| Ten named sections in this episode | Directly observed from chapter labels and transcript |
| 1080p output | XYZ Explainer improvement, not reference property |
| Subtle motion on stills | Optional XYZ improvement, not asserted as a reference feature |
| Exact transition type and duration | Not reliably measured from the low-resolution sample; agent must not pretend otherwise |
| Precise narration delivery/music mix | Not documented in this spec; the transcript supports textual analysis, not a full audio engineering measurement |

### 4.6 The reusable format principle

**Keep the frame consistent; let the subject change.** The viewer should instantly recognize the chapter interface, while each chapter's images and emblem communicate the topic. The black stage gives visual assets room to breathe, and the white strip acts as a stable navigation system.

The goal is to reproduce this high-level visual grammar with original assets and better production quality — not to trace, clone or reuse the original creator's exact graphics.

---

## 5. XYZ Explainer's video design system

### 5.1 Core frame specification

| Property | XYZ default |
|---|---|
| Canvas | 1920 × 1080 (16:9) |
| Frame rate | 30 fps progressive unless a project-specific reason requires otherwise |
| Colour space | Rec.709 SDR for standard YouTube delivery |
| Header band | White / near-white, approximately 18–19% of frame height |
| Main stage | Black / near-black, remaining 81–82% |
| Header text | Dark, legible rounded or humanist display sans; restrained handwritten character is acceptable |
| Header emblem | One simple vector symbol related to the current chapter |
| Main visual | One primary image, document, diagram or artefact per composition |
| Image fit | `contain` by default; never stretch or crop significant evidence |
| Safe area | Keep critical information within the central 90% of the canvas |
| Minimum output | 1920 × 1080; do not intentionally render at 144p |

Approximate layout at 1080p:

- Header: 195–205 px high.
- Main stage: 875–885 px high.
- Chapter heading: optically centred horizontally in the strip, with the emblem in the right-side icon zone. Maintain consistent padding and title baseline.
- Main visual: centred in the stage with generous negative space. Its size depends on the source aspect ratio and legibility, not on a fixed arbitrary box.

The pixel values are a starting grid derived from the reference proportions. Tune optical alignment at 1080p; do not mechanically scale a tiny raster frame.

### 5.2 Header design rules

- Keep the band white or warm white; no gradients, heavy shadows or decorative clutter.
- Use one consistent heading typeface across the whole episode.
- Use a chapter emblem that is simple at small sizes and recognisable in silhouette.
- Prefer hand-drawn/vector emblems, historically grounded symbols or simple custom pictograms. Do not use emoji characters as the icon system.
- Emblems should be newly drawn, public-domain, or appropriately licensed. Do not lift the exact icon asset from the reference channel.
- Keep title wording concise. If the chapter title is long, use a shorter editorial heading while preserving the full subject wording in the script/metadata.
- Avoid adding a channel logo, subscribe callout or extra tagline to every frame. The reference layout is intentionally sparse.

### 5.3 Main-stage design rules

- Base: pure black or a very dark neutral. Use an almost invisible texture only if it helps separate a chapter; never let texture compete with evidence.
- Primary asset: one clear focal point. The source should be large enough to identify, but the entire item need not fill the frame.
- Keep the source's original proportions. Never make a portrait manuscript wide just to fill the stage.
- Use a clean, high-quality crop when the full source is not relevant. If cropping, preserve the context needed to understand the object and do not remove a provenance label that changes its meaning.
- A small, restrained pan or zoom may be added to a still image to prevent the scene from feeling dead. Keep it slow and subtle. The original format's quietness is a feature.
- Use split-screen or side-by-side comparisons only when comparison is the content. Do not turn every frame into a collage.
- Diagrams should be custom and legible. Avoid tiny labels that would be unreadable on a phone.
- Keep visual density low. One main visual is usually stronger than seven unrelated images at once.

### 5.4 Typography and text on stage

The reference's main stage is mostly image-led, not caption-led. Preserve that restraint.

- Do not burn full paragraphs onto the stage.
- **Binding — no baked-in narration captions on the black stage.** Narration captions are delivered exclusively as an **SRT sidecar / CC track for accessibility only**, generated from our own VO word timings. They are never composited into the picture, at any beat, in any format profile. (This supersedes any older template note about bottom-left burned-in captions.)
- The on-stage frame is limited to the **chapter band + one centred licensed still + optional restrained annotation** (a short label, date, name, map annotation, arrow or brief definition that materially helps comprehension). Nothing else is drawn on the stage.
- Do not cover an artefact's important details with a text block or annotation.
- Use a maximum of two type families in a scene unless a document itself is being shown.
- SRT/CC subtitles must be accurate and correctly timed; because they are outside the picture, they cannot obscure the main evidence.
- Avoid decorative all-caps text as a replacement for explanation.

### 5.5 Transitions and motion

The supplied low-resolution source is not a trustworthy basis for claiming exact transition curves or frame counts. Use a restrained documentary motion language:

- Hard cuts are acceptable when changing evidence or making a clear argumentative point.
- Short dissolves can be used between related archival images when the visual relationship is continuous.
- Chapter changes should be clear and consistent. A simple change of header label/emblem with a clean cut or brief fade is sufficient.
- A slow 2–4% push-in or pan across a still image is an optional enhancement, not a mandatory effect.
- Do not apply fast zooms, whip pans, glitch effects, particle effects or 3D camera moves simply because a library supports them.
- Motion should reveal, compare or emphasise something. If it does none of those, remove it.
- Avoid transition presets that draw attention away from the content.

### 5.6 Accessibility and small-screen test

- View the export at 100% on a 1080p display and at a reduced mobile-size preview.
- A viewer must be able to identify the chapter title at phone size.
- Important manuscript text must either be shown as a readable crop with a narrated explanation or not be presented as if viewers can read it.
- Ship a correct SRT caption / CC track alongside the master — captions are never baked into the picture (§5.4).
- Maintain clear contrast; never rely on colour alone to convey a distinction.

---

## 6. Episode formats and story architecture

Do not force every subject into the same listicle. Preserve the visual template while adapting the narrative form.

### 6.1 Recommended episode formats

1. **The numbered deep dive** — “X strange / forgotten / misunderstood things explained.” Suitable for a set of related items, but each item must contribute to one larger idea. This is the format behind house title formula A; see the **list-collection rule** in the 2026 reset section for the binding 8–12-item, own-title-and-emblem requirements.
2. **The origin story** — trace an idea, object, word, symbol, ritual or institution through time.
3. **The myth-versus-record investigation** — compare a familiar story with the surviving documents and what historians can responsibly infer.
4. **The intellectual crossroads** — follow one idea across two or more cultures, disciplines or periods without pretending the traditions are identical.
5. **The philosophical question** — open with a concrete case, then use history and philosophy to examine a question such as “Can language describe reality?”
6. **The history of a misconception** — explain how a claim originated, spread, changed and became accepted.
7. **The object biography** — one artefact, manuscript, image, instrument or site as a doorway into a larger story.
8. **The concept explained** — unpack a difficult philosophical, psychological, linguistic or scientific concept through examples and historical context.

### 6.2 Default flagship duration

> **Superseded by the 2026 reset:** the current target is **12–20 minutes** (default 14–17). The 12–16-minute guidance below is retained as a legacy variant only.

- Target: **12–16 minutes** *(legacy — see reset section)*.
- The reference is 15:04; a similar duration is a useful default, not a strict requirement.
- Do not pad a short subject to reach 15 minutes. Do not cut necessary context merely to hit a target.
- The agent must estimate the runtime from spoken word count and the intended delivery rate, then confirm it after voiceover generation.

### 6.3 Suggested structure for a 12–16 minute episode

| Section | Approximate time | Purpose |
|---|---:|---|
| Cold open | 0:00–0:20 | A striking question, contradiction or vivid claim |
| Promise/context | 0:20–0:50 | Explain what the viewer will understand by the end |
| Setup | 0:50–1:20 | Define terms, time period and central tension |
| Main chapters | 1:20–13:50 | Evidence, context, comparisons and progressive development |
| Synthesis | 13:50–14:40 | Connect the chapters and answer the central question |
| Closing | 14:40–15:10 | Memorable conclusion and light call to action |

This is a flexible timing map for a roughly 15-minute episode. Use more or fewer chapters depending on the subject. A list episode may use 8–10 compact chapters; a philosophical investigation may use 4–6 larger movements.

### 6.4 Chapter-level narrative pattern

For each chapter, use the sequence below where it fits:

1. **Entry:** State the chapter's question or the surprising detail.
2. **Context:** Identify the people, place, text, period or tradition.
3. **Evidence:** Show the primary document, artefact, image or reliable source.
4. **Explanation:** Explain what the evidence actually supports.
5. **Complication:** Show the uncertainty, scholarly debate, alternative interpretation or later myth.
6. **Personality beat:** Add one brief, natural joke or observation if the moment allows.
7. **Connection:** Explain why this chapter matters to the episode's larger question.
8. **Handoff:** Lead into the next chapter with a question, contrast or consequence.

Not every chapter needs all eight beats. Do not let the template make the narration formulaic.

### 6.5 Cold-open patterns

Prefer hooks that reveal a real tension:

- “What if the most interesting part of this story is the document nobody can agree how to interpret?”
- “Humans have repeatedly tried to invent a language that could do more than ordinary speech. The reasons are stranger — and more human — than they first sound.”
- “This symbol appears in places that seem unrelated. So is there a shared origin, or are we doing that thing where the human brain connects dots with absolutely no permission?”

The hook must be supportable by the research. Never start with a false fact and correct it later merely for shock value.

---

## 7. Topic discovery and originality engine

The agent must actively generate original ideas. It must not wait for the user to supply every topic, and it must not recycle a familiar list simply because the reference video did it.

### 7.1 Required ideation process

For every new episode cycle:

1. Read the channel bible and the existing episode/idea ledger, if one exists.
2. Identify subjects recently used by XYZ Explainer and avoid repeating their central question, examples, title shape or source cluster.
3. Search current public sources for emerging discussions, anniversaries, new research, newly digitised collections, newly accessible archives, disputed claims and overlooked connections.
4. Generate at least **20 raw concepts** across at least five editorial pillars.
5. Convert the strongest concepts into specific viewer-facing questions, not just broad subjects.
6. Search for each shortlisted concept to confirm that it has evidence, visual material and an angle that can be made distinct.
7. Score and rank the ideas using the model below.
8. Present a shortlist of 5–8 strong concepts with a one-sentence premise, why it is interesting, the unique angle, evidence prospects and likely visual richness.
9. Select the best eligible concept and proceed autonomously unless the user has explicitly asked to approve a topic first.
10. Save rejected and selected ideas, reasons, sources checked and date into the idea ledger so the same concepts are not recycled.

### 7.2 Originality score (100 points)

| Dimension | Points | What earns a high score |
|---|---:|---|
| Distinctiveness | 20 | A fresh question, unusual connection or underexplored angle |
| Evidence quality | 20 | Credible primary sources and independent corroboration are available |
| Narrative potential | 15 | There is a clear question, tension, development and satisfying conclusion |
| Visual potential | 15 | Strong public-domain/licensed artefacts, manuscripts, maps, images or custom diagrams exist |
| Viewer relevance | 10 | The subject connects to a question, assumption or curiosity a general viewer may have |
| Interdisciplinary depth | 10 | More than one meaningful field contributes to the explanation |
| Production feasibility | 10 | Research, rights, narration and visuals can be completed within available tools and constraints |

**Minimum selection score:** 72/100. A high score does not excuse weak evidence. If evidence quality is below 12/20, do not greenlight without additional research.

### 7.3 Anti-repetition rules

- Maintain a searchable `idea-ledger.json` or equivalent database.
- Record title, central question, thesis, pillars, named people/objects, sources, unique angle, score, status and publication date.
- Do not make a new episode that is essentially the same idea with a different headline.
- Avoid repeating the same central example in the next 5 episodes unless it is a deliberate sequel or comparison.
- Before greenlighting, compare the new concept with at least the last 12 published or greenlit ideas.
- Use semantic comparison where available: compare the underlying question and thesis, not merely matching keywords.
- If a topic overlaps, the agent must either find a genuinely different angle or reject it.
- A new title does not make an old idea original.

### 7.4 Idea-generation lenses

Use these to make concepts less generic:

- **Origin:** Who first recorded it, and what problem were they solving?
- **Misunderstanding:** What do people commonly get wrong?
- **Unexpected connection:** What does it have in common with a seemingly unrelated field?
- **Power:** Who controlled the idea, text, language, ritual or interpretation?
- **Translation:** What changed when the concept moved between languages or cultures?
- **Evidence gap:** What survives, and what has been lost?
- **Philosophical consequence:** What does this imply about knowledge, identity, reality, consciousness or morality?
- **Modern afterlife:** Where does the idea still appear today?
- **Counterintuitive comparison:** What changes when two traditions are compared carefully rather than collapsed into one?
- **Human behaviour:** Why would people find this idea compelling?

### 7.5 Example of a distinct angle from the supplied reference subject

A possible direction — **not an instruction to reuse the reference episode's exact list** — is:

**Working question:** “Why do humans keep inventing languages that ordinary people cannot understand?”  
**Potential lens:** language, authority, sacredness, identity, secrecy, ritual, artistic invention and the philosophical limits of communication.  
**Why it is distinct:** it asks a broader question about human behaviour and the power of language, rather than simply presenting ten “forbidden religious languages.” It can include sacred, constructed, coded, ritual and artistic systems only where research supports the connection.

The agent should still test this candidate against the idea ledger and current research before selecting it. It is an example of the desired interdisciplinary angle, not a locked first episode.

---

## 8. Research protocol: every claim must survive contact with a source

The agent must use available public research tools and a browser-capable workflow. Search snippets alone are not sufficient for strong factual claims.

### 8.1 Browser and research capability

Use the best browser/research capability actually available in the agent environment:

- A connected agent browser or browser-use tool, when available.
- A search tool for discovery and a browser for opening and inspecting the underlying pages.
- Playwright or another standards-based browser automation library as a fallback when the agent environment has no native browser action.
- Direct HTTP retrieval only for pages and files that are publicly accessible and permitted by the site's terms.

Do not assume a tool exists. Inspect the environment and its documentation before choosing an implementation. If a tool is unavailable, report the limitation and use the best permitted fallback. Do not fabricate that a browser was used.

### 8.2 Search workflow

For each episode:

1. Search the central question using several differently worded queries.
2. Search for the relevant primary document, manuscript, catalogue record, historical edition, archive entry, dataset or original research paper.
3. Search for academic literature: peer-reviewed papers, university publications, scholarly books, academic encyclopedias and reputable research institutions.
4. Search for independent corroboration. Avoid relying on one article that repeats another article's claim.
5. Search for contrary interpretations, disputes and known errors.
6. Open and read relevant pages, not only their search-result snippets.
7. Record the exact source URL, title, author/institution, publication date, access date, relevant passage/page and the specific claim it supports.
8. Check whether the source is primary evidence, a scholarly interpretation, journalism, a religious/traditional source or a popular retelling.
9. Revisit any source whose date, authorship, provenance or credibility is uncertain.
10. Save the source ledger with the episode materials.

### 8.3 Source hierarchy

Prefer sources in this order when appropriate:

**Tier 1 — Primary material**

- Original texts, historical manuscripts and early printed editions.
- Digitised archival documents and historical catalogues.
- Archaeological object records and museum collection entries.
- Original scientific papers, datasets and documented experimental methods.
- Official legal, institutional or historical records.
- Recorded oral histories and contemporary accounts, with their provenance explained.

**Tier 2 — Scholarly interpretation**

- Peer-reviewed journals.
- University presses and scholarly monographs.
- Specialist encyclopedias and academic reference works.
- Research institutes, libraries, archives and museum scholarship.
- Critical editions and reliable translations with commentary.

**Tier 3 — Reputable explanatory sources**

- Established journalism with named authors and references.
- Well-edited specialist publications.
- Documentaries or interviews when the speaker's expertise and evidence are identifiable.

**Tier 4 — Discovery leads only**

- Blogs, Reddit, forums, social media, unsourced videos, fan wikis and commercial SEO pages.

Tier 4 sources can reveal what people are discussing or point toward a source. They must not carry major factual claims on their own.

### 8.4 Minimum research standard

For a typical 12–16 minute episode, aim for:

- 10–20 useful sources, depending on complexity.
- At least 3 primary or near-primary sources when they exist and are accessible.
- At least 3 independent scholarly, institutional or specialist sources for the core claims.
- Two independent reliable sources for important factual statements unless the statement is directly established by a primary record and the source's authenticity is clear.
- More research for contentious religious, medical, psychological, political, scientific or archaeological claims.

These are minimum working targets, not a reason to pad a bibliography with irrelevant links.

### 8.5 Claim ledger

Every substantive claim in the script must map to a research entry. Keep a claim ledger with these fields:

| Field | Required content |
|---|---|
| Claim ID | Unique identifier |
| Claim text | Exact sentence or proposition planned for narration |
| Claim type | Date, event, quote, etymology, interpretation, scientific result, belief, disputed claim, etc. |
| Source(s) | URLs and bibliographic information |
| Evidence passage | Exact passage, page, catalogue entry or dataset relevant to claim |
| Evidence status | Verified / qualified / disputed / unsupported / rejected |
| Confidence | High / medium / low, with reason |
| Script wording | Approved phrasing that reflects the confidence level |
| Visual support | Asset or graphic that illustrates the claim |

No high-impact factual claim should remain unlinked when the script is approved.

### 8.6 Evidence labels and wording

Use this mental classification even if the labels are not shown on screen:

- **Documented:** Supported directly by a reliable primary record or strong independent evidence.
- **Well-supported interpretation:** A reasoned scholarly conclusion, but still an interpretation.
- **Traditional belief:** A claim held within a religious, philosophical or cultural tradition. Explain whose belief it is.
- **Contested:** Credible sources disagree or evidence is incomplete.
- **Speculative:** An interpretation that goes beyond the available evidence.
- **Unsupported / false:** No reliable support or directly contradicted by better evidence. Do not repeat as fact.

Useful narration language:

- “The surviving text says…”
- “According to this tradition…”
- “The manuscript is genuine, but the interpretation is disputed.”
- “Some modern writers suggest…”
- “There is no reliable evidence that…”
- “Researchers have proposed several explanations…”
- “We can document the practice; we cannot independently verify the supernatural explanation.”

### 8.7 Quotes and translations

- Verify quotations against the original source or a reliable scholarly edition.
- Preserve original spelling only when it is relevant; otherwise explain modernisation.
- Identify the translator and edition where the translation affects meaning.
- Do not invent a quotation from a paraphrase.
- Keep quotations short and contextualise them.
- Never merge separate passages into a single quotation.
- For ancient or religious languages, do not imply certainty about pronunciation unless a source supports it.

### 8.8 Scientific and psychological claims

- Identify study design, sample size, limitations, replication status and what the researchers actually measured.
- Distinguish correlation from causation.
- Do not turn a small neuroimaging study into a claim about all people or all religious experience.
- Do not present a proposed mechanism as established fact.
- Prefer systematic reviews, meta-analyses and high-quality replicated studies for broad conclusions.
- If a scientific claim is debated, include that uncertainty in the narration.

### 8.9 Research stop rule

Do not greenlight an episode whose main thesis depends on an unsupported claim. Either find a defensible angle, narrow the claim, frame it as a belief or legend, or reject the idea.

---

## 9. Asset discovery and media sourcing

The agent should actively search the public web for material that improves the explanation. It must source assets responsibly, not just download the first image that looks good.

### 9.1 Preferred asset sources

Search official collection sites and item-level records first. Useful starting points include:

- Wikimedia Commons — check the individual file page and licence, not only the thumbnail.
- Internet Archive — check the collection item's rights statement and the status of the exact scan or edition.
- The Metropolitan Museum of Art Open Access collection — verify the object record and rights marker.
- Smithsonian Open Access — verify the item-level metadata and usage terms.
- Rijksmuseum collection — verify the specific work's rights statement.
- Library of Congress digital collections — check rights and access notes on the item page.
- Europeana — use item-level rights statements and metadata.
- Wellcome Collection — check the individual asset's licence.
- National, university and specialist libraries, archives, museums, manuscript repositories and archaeological databases.
- Government and intergovernmental open-data portals where relevant.

These are discovery starting points, not blanket permission to reuse every item hosted there. Rights differ by asset, scan, photograph, edition and jurisdiction.

### 9.2 Asset rights rules

- Publicly viewable does not automatically mean public domain.
- Verify the rights status of each asset individually.
- Prefer public-domain or clearly licensed items.
- Follow Creative Commons attribution, share-alike, non-commercial, no-derivatives or other conditions exactly.
- XYZ Explainer may be monetised. Do not use an asset carrying a non-commercial restriction unless its use is clearly permitted for the specific project and distribution model.
- Do not use “no known copyright restrictions” as a substitute for reading the item's rights notes.
- Do not bypass paywalls, logins, DRM, technical restrictions or access controls.
- Do not download material from sites whose terms prohibit the intended reuse.
- Do not assume a Google Images result is a usable source. Navigate to the original item page.
- If permission is unclear, find another asset or request permission.

### 9.3 Asset ledger

For every visual asset, store:

| Field | Meaning |
|---|---|
| Asset ID | Stable local identifier |
| Local filename | Exact file path in episode folder |
| Description | What the image actually depicts |
| Creator / photographer | When known |
| Institution / host | Museum, archive, library, publisher or author |
| Original item URL | Item-level page, not just a homepage or search page |
| Licence / rights statement | Exact stated terms |
| Attribution text | Required credit, if any |
| Resolution | Pixel dimensions |
| Usage | Which chapter/scene uses it |
| Treatment | Crop, zoom, colour correction, annotation or restoration |
| Verification | Who/what checked the rights and when |

Keep the original downloaded file unchanged in a source-assets folder. Create a separate working derivative for cropping, colour correction or animation.

### 9.4 Image-quality rules

- Prefer original high-resolution scans or photographs.
- Do not upscale a tiny thumbnail and present the result as a high-quality source image.
- Do not erase a watermark or remove a rights notice.
- Do not materially alter an artefact so that the alteration could be mistaken for its original appearance.
- If an image is a modern reconstruction, label it as a reconstruction.
- If an illustration is AI-generated or artist-created, do not present it as a historical artefact or authentic archival photograph.
- Use custom diagrams for concepts that do not have a legitimate visual source.
- Do not reuse the same image repeatedly just to fill time.

### 9.5 Asset search strategy

For each chapter, search in this order:

1. Exact object, text, manuscript, person, place or historical event.
2. Institution holding the object or digitised record.
3. Scholarly publication that identifies the item.
4. Related contextual images that can honestly illustrate the narration.
5. A custom diagram or clearly labelled reconstruction if no suitable source image exists.

A relevant image must add information. “Looks ancient” is not sufficient.

### 9.6 Audio, music and effects

- Use music and sound effects only with documented rights for the intended use.
- Maintain a music/effect asset ledger just like image assets.
- Keep music underneath the narration; it should not make speech harder to understand.
- Use restrained transitions and ambience. Do not add ominous drones to imply danger or conspiracy when the evidence does not support that framing.
- No unlicensed commercial songs, sound clips or film audio.
- The voiceover must remain intelligible on phone speakers.

---

## 10. Narration script engineering

### 10.1 Word-count and runtime planning

Use the target speech rate and script word count to estimate runtime:

`estimated_seconds = spoken_word_count / words_per_minute * 60`

A starting range for conversational explanatory narration is **130–155 words per minute**, depending on sentence complexity, pauses and delivery. Confirm the real duration from the generated/recorded audio; do not rely only on the formula.

For a 15-minute episode, a rough planning range is about 1,950–2,325 spoken words at 130–155 WPM, before allowing for pauses, title cards, silence or longer visual holds. The final audio duration is authoritative.

### 10.2 Script format

Every final script must contain:

- Working title and central question.
- One-sentence thesis.
- Intended audience and tone note.
- Estimated runtime and spoken word count.
- Cold open.
- Introduction and roadmap.
- Chapter headings with estimated durations.
- Spoken narration in natural paragraphs.
- Pronunciation notes for unfamiliar names and words.
- Evidence notes / claim IDs for every factual section.
- Visual cue IDs aligned to the asset ledger and storyboard.
- Chapter handoffs.
- Conclusion and a short, non-intrusive call to action.

### 10.3 Script quality requirements

- Start with a hook, not a long channel introduction.
- Give the viewer the central question early.
- Explain unfamiliar terms the first time they appear.
- Introduce people, dates and institutions with enough context to understand their relevance.
- Avoid huge blocks of names and dates without a narrative purpose.
- Use examples and comparisons to explain abstract concepts.
- Explain why each chapter belongs in the episode.
- Avoid repeating the same explanation in the intro, chapter and conclusion.
- Do not use a joke to bridge a missing logical step.
- End with a conclusion that answers or reframes the opening question.

### 10.4 Writing originality

- Do not copy the source video's transcript, wording or paragraph structure.
- Do not paraphrase another creator's script sentence by sentence.
- Research the underlying subject independently and form an original thesis and outline.
- A familiar topic can be covered if XYZ Explainer has a distinct question, evidence selection, explanation and narrative path.
- Do not imitate another channel's distinctive catchphrases, recurring jokes, exact graphics or mascot.

---

## 11. Storyboard and timing system

The storyboard is the bridge between verified narration and the rendered video. It must exist before rendering.

### 11.1 Storyboard row fields

Each row should contain:

| Field | Required detail |
|---|---|
| Scene ID | Stable ID |
| Start / end | Timeline timecode |
| Chapter | Current chapter label |
| Narration span | Exact line(s) spoken during the scene |
| Main asset | Asset ID or diagram ID |
| Asset mode | Still, crop, split, map, chart, diagram, document close-up |
| Composition | Position, fit, scale and safe area |
| Motion | None, slow pan, slow zoom, fade, highlight or annotation |
| On-screen text | Only essential text, if any |
| Transition in/out | Cut, dissolve, fade or other restrained transition |
| Evidence reference | Claim IDs and source IDs |
| Notes | Accessibility, pronunciation, rights or layout notes |

### 11.2 Visual coverage targets

- Every major factual passage should have a relevant visual, even if that visual is a simple diagram.
- Use enough visual variation to maintain attention, but do not change images so rapidly that viewers cannot inspect them.
- A still image may be held longer when the narration explains a specific detail. In that case, use a slow crop or a narrated pointer/annotation if it improves comprehension.
- Do not change images just to match every sentence. Visual changes should follow meaningful information units.
- Use maps for geography, timelines for chronology, diagrams for relationships and manuscript close-ups for textual evidence.

### 11.3 Evidence-first visuals

When a script says “the manuscript shows,” show the manuscript or the exact relevant part if rights allow. When it says “a later writer claimed,” show the later writer's publication, not a generic ancient temple. When it says “modern researchers found,” show the study, dataset, method or an honest explanatory graphic. Do not use unrelated historical stock imagery as fake evidence.

---

## 12. Production architecture and coding-agent implementation

The channel bible is technology-agnostic, but the preferred approach is a reliable, repeatable timeline system.

### 12.1 Preferred stack

**Default recommendation:** Node.js / TypeScript + React + Remotion for timeline composition and rendering, with FFmpeg for media inspection, audio handling and final encoding.

Supporting tools where useful:

- HTML/CSS/SVG for chapter strips, labels, diagrams and simple motion graphics.
- GSAP for precise motion when required.
- Canvas for custom drawing or lightweight visualisation.
- Three.js only when real 3D geometry, spatial relationships, camera movement or depth materially improves the explanation.
- Playwright for public-web research assistance, screenshot capture of permitted pages and automated visual QA where a native agent browser is unavailable.
- A conventional editor may be used when the workflow benefits from it, but the agent must document the chosen editor, export settings and reproducibility constraints.

Do not use Three.js merely to make an ordinary archival still image look expensive. The reference format's strength is clarity and disciplined evidence presentation.

### 12.2 Modular production pipeline

1. **Research module:** browser search, source capture, source classification and claim ledger.
2. **Idea module:** idea discovery, novelty comparison, scoring and ledger maintenance.
3. **Script module:** outline, narration, humour pass, fact-check pass and final word count.
4. **Asset module:** public-source retrieval, rights verification, local asset organisation and asset ledger.
5. **Storyboard module:** timecodes, narration mapping, visual selection and transition plan.
6. **Template module:** reusable header, main stage, emblem, image fitting, text labels, diagrams and optional subtitles.
7. **Render module:** compose scene timeline and render video/audio.
8. **QA module:** inspect frames, audio levels, captions, source coverage, timing, rights ledger and export integrity.
9. **Packaging module:** final MP4, thumbnail, title/description, credits, captions, sources and production report.

### 12.3 Suggested project structure

```text
xyz-explainer/
├── AGENTS.md
├── README.md
├── docs/
│   └── XYZ_EXPLAINER_CHANNEL_BIBLE.md
├── content/
│   ├── ideas/
│   │   └── idea-ledger.json
│   └── episodes/
│       └── episode-001-topic-slug/
│           ├── research.md
│           ├── sources.json
│           ├── claims.json
│           ├── script.md
│           ├── pronunciation.md
│           ├── storyboard.json
│           ├── asset-ledger.json
│           ├── credits.md
│           └── qa-report.md
├── assets/
│   ├── source-originals/
│   ├── working-derivatives/
│   ├── audio/
│   ├── fonts/
│   └── brand/
├── src/
│   ├── components/
│   │   ├── ChapterHeader.tsx
│   │   ├── EvidenceStage.tsx
│   │   ├── ImageContain.tsx
│   │   ├── Diagram.tsx
│   │   └── SubtitleTrack.tsx
│   ├── templates/
│   │   └── ReferenceStyleExplainer.tsx
│   ├── episodes/
│   └── render/
├── public/
├── renders/
└── scripts/
    ├── inspect-media.ts
    ├── validate-ledgers.ts
    └── qa-render.ts
```

This is a recommended structure, not a demand to create empty files. Build only the modules required for a functioning pipeline. Do not leave dead code, fake integrations or placeholder buttons.

### 12.4 Data-driven episode composition

Keep content, timestamps and assets in structured episode data rather than hardcoding every scene into one giant component. Example shape:

```json
{
  "episodeId": "episode-001",
  "title": "Working episode title",
  "resolution": { "width": 1920, "height": 1080 },
  "fps": 30,
  "chapters": [
    {
      "id": "chapter-01",
      "title": "Chapter title",
      "emblem": "chapter-01.svg",
      "scenes": [
        {
          "id": "scene-001",
          "start": 0,
          "duration": 8.5,
          "assetId": "asset-001",
          "fit": "contain",
          "motion": "subtle-zoom-in",
          "claimIds": ["claim-001"]
        }
      ]
    }
  ]
}
```

Use a validated schema in the actual project. The example is illustrative; do not assume every field or motion type exists in a particular library.

### 12.5 Rendering and export

- Use 1920×1080, 30 fps, progressive scan as the default.
- Encode a high-quality H.264 MP4 for standard YouTube delivery unless there is a clear reason to use a different codec/container.
- Keep audio at 48 kHz in the final master unless the chosen workflow or platform requires otherwise.
- Use a high-quality bitrate/CRF setting appropriate for image-heavy footage; inspect the actual result instead of trusting a preset name.
- Keep the project source, assets, script, storyboard and export settings so the video can be revised.
- Do not claim a render is complete until the file exists, has non-zero size, has the expected duration/resolution/frame rate/audio stream and has been visually and audibly checked.

---

## 13. Audio and voiceover direction

The supplied transcript demonstrates a dense explanatory narration, but transcript text alone does not prove the reference voice's timbre, performance, exact music bed or sound design. XYZ Explainer should define its own repeatable delivery.

### 13.1 Narrator delivery

- Natural conversational voice; not a theatrical documentary announcer.
- Confident but not overconfident.
- A dry smile in humorous lines; no forced laugh.
- Clear pronunciation of unfamiliar names and foreign words.
- Slightly more energetic on the hook and chapter handoffs; calmer when explaining evidence.
- Leave space after a strong question or important distinction.

### 13.2 Recording / TTS quality

- Generate or record the narration only after the script is fact-checked and pronunciation notes are ready.
- Listen to the complete audio before editing the visuals to it.
- Fix mispronunciations, clipped words, strange pacing, robotic emphasis and inconsistent loudness.
- If using TTS, test difficult names and sentences in context; do not assume phonetic spelling will work without listening.
- Do not stretch or time-compress speech to force it into the storyboard. Adjust the edit or rewrite the sentence.

### 13.3 Mix

- Voiceover is always the foreground element.
- Music is a supporting bed, not a competing lead.
- Use subtle ambience only when it helps establish context.
- Avoid exaggerated cinematic impact sounds on ordinary historical claims.
- Avoid sudden loudness jumps between narration, music and effects.
- Check the final mix on headphones and ordinary phone/laptop speakers.

---

## 14. Packaging: titles, thumbnails, description and credits

### 14.1 Titles

A title should make a specific promise about the question or discovery. It must not overstate what the research proves.

> **2026 reset note:** the house title formula ("Every [adjective] [category] You've Never Heard Of Explained" / "The [object] That [surprising verb] — Explained in N Minutes") supersedes the patterns below. Keep the "must not overstate" rule.

Useful patterns:

- “Why Did [People/Tradition] Invent [Unusual Thing]?”
- “The Strange History of [Specific Concept]”
- “What [Symbol/Word/Practice] Actually Meant”
- “[Number] Unusual Ideas That Changed How People Saw the World”
- “The Real Story Behind [Popular Claim]”
- “Can [Big Idea] Really Explain [Question]?”

Use “forbidden,” “banned,” “secret,” “lost,” “ancient,” “first,” “world's oldest” or “suppressed” only when the evidence supports the word. Do not use a stronger claim merely because it is clickable.

### 14.2 Thumbnails

The thumbnail should be designed separately from the in-video reference template. Do not put the chapter strip across the thumbnail simply because it appears in the video.

> **2026 reset note:** thumbnails now follow the **flat icon-grid grammar** (own flat circular icon cards on white, licensed marker-font label, no watermarked stock, no on-frame credits) documented in `studio/projects/004-nko-alphabet/CONTENT-STRATEGY.md`. The restraint principles below still apply.

- One main subject or visual metaphor.
- One clear curiosity gap.
- Minimal words, ideally 2–5 short words if text is needed.
- Strong subject/background separation.
- Use authentic archival imagery or an explicitly stylised illustration.
- Avoid collage overload, fake historical artefacts, fake quotations or misleading “proof.”
- Keep text and focal object readable at small sizes.
- Make a different thumbnail composition from other recent uploads.

### 14.3 Description and source credits

The description should include:

1. A concise episode summary.
2. The key question and scope.
3. Chapter timestamps.
4. Important source links and further reading.
5. Asset credits/attributions required by licences.
6. Clarifications for contested claims, if needed.
7. Credits for music, narration or special assets when required.

Keep a fuller bibliography and rights ledger in the project folder even when the public description has a shorter source list.

---

## 15. Quality assurance and rejection gates

An episode is not “done” because the render command succeeded.

### 15.1 Research gate

- [ ] Central question and thesis are clear.
- [ ] Every major factual claim has a source record.
- [ ] Important claims are independently corroborated where possible.
- [ ] Primary sources have been checked when available.
- [ ] Contradictory evidence and scholarly disagreement are represented fairly.
- [ ] Belief, tradition, interpretation and empirical fact are distinguished.
- [ ] Unsupported claims have been removed or explicitly qualified.

### 15.2 Originality gate

- [ ] Idea compared against the last 12 published/greenlit topics.
- [ ] Distinct question and angle are written down.
- [ ] The script is independently written, not copied or sentence-paraphrased.
- [ ] The examples and story order serve XYZ Explainer's own thesis.
- [ ] The title and thumbnail do not imitate another creator's distinctive packaging.

### 15.3 Narration gate

- [ ] Narration is conversational, sarcastic and humorous without being forced.
- [ ] Jokes do not distort facts or punch down.
- [ ] Unfamiliar terms and names are explained and pronounced.
- [ ] No paragraph is unnecessarily dense.
- [ ] The cold open earns the viewer's attention.
- [ ] The ending answers or reframes the opening question.
- [ ] Estimated runtime is confirmed against the actual audio.

### 15.4 Visual gate

- [ ] White chapter strip and black main stage remain consistent.
- [ ] Chapter title and emblem are correctly paired.
- [ ] Assets are centred, proportional and legible.
- [ ] No image is stretched or misleadingly cropped.
- [ ] Visuals support the exact narrated point.
- [ ] No broken links, placeholder graphics, accidental blank frames or unrelated stock imagery.
- [ ] Any diagrams, maps or timelines are accurate and readable.
- [ ] Subtitles, if included, do not obscure key evidence.

### 15.5 Rights gate

- [ ] Each third-party asset has an item-level source URL.
- [ ] Each asset has a verified licence/rights note.
- [ ] Required attribution is included.
- [ ] Music and effects are licensed for intended use.
- [ ] No paywall, DRM or access restriction has been bypassed.

### 15.6 Render gate

- [ ] MP4 exists and opens.
- [ ] Resolution, aspect ratio, frame rate and audio stream are correct.
- [ ] Total duration matches the episode plan.
- [ ] No audio clipping, missing narration, silence gaps or unintended overlaps.
- [ ] No black flashes, frozen frames or broken transitions unless intentional.
- [ ] Sample frames from every chapter have been inspected.
- [ ] Full video has been watched or listened to in a real playback pass.
- [ ] Final QA report records defects and their resolution.

### 15.7 Automatic rejection conditions

Do not publish or call the task complete if:

- A central claim is demonstrably false or materially unsupported.
- The episode implies a supernatural or conspiratorial explanation is an established fact without evidence.
- An asset's rights are unknown and no alternative/permission exists.
- A script or image is copied from another creator.
- Narration is unintelligible or the final audio is broken.
- The visual template is inconsistent enough that the episode no longer reads as XYZ Explainer.
- A render has not been checked.

---

## 16. The supplied transcript: useful content map, not a fact-checked authority

The supplied transcript covers ten subjects. This list is useful as a record of what the reference episode discusses and as a map of possible interdisciplinary territories. It is **not** a verified research source and must not be copied as a ready-made script.

| Transcript subject | Potential XYZ Explainer connection | Research caution before making claims |
|---|---|---|
| Adamic language | Linguistic origins, theology, naming, the relationship between words and reality | Distinguish scriptural narrative, later theological speculation, Jewish/Christian interpretations and modern claims. Do not present “molecular structure” or a literal language algorithm as a textual fact without direct evidence. |
| Enochian | Renaissance intellectual history, angelology, constructed languages, cryptography and ritual | Verify the historical record of John Dee and Edward Kelley, manuscripts, alphabet, terminology and later Golden Dawn/Crowley interpretations. Claims about portals, dangerous frequencies or neurological effects require evidence and should not be repeated as fact. |
| Lingua Ignota | Hildegard of Bingen, medieval creativity, language invention, music and religious life | Verify the manuscript, word count, alphabet and structure from scholarly catalogues. Claims about a deliberate cryptographic “veil” or exact motive require evidence; do not invent Hildegard's intention. |
| Glossolalia | Language, religion, psychology, neuroscience and group experience | Distinguish glossolalia from xenoglossy. Describe religious interpretation separately from psycholinguistic research. Check study design, sample size and limits before mentioning brain imaging. |
| Reformed Egyptian | Religious text, epigraphy, historical claims, translation and evidence | Separate what the Book of Mormon says, what Joseph Smith reported, what the Anthon transcript is claimed to be and what Egyptologists conclude. Do not assert that Egyptian was an objectively proven compression technology or that Hebrew could not fit the same text. |
| Sandhya Bhasha | Tantric texts, metaphor, interpretation, secrecy and philosophy of language | Verify the term's uses in specific texts and traditions. Avoid treating every expression as a fixed code or presenting one interpretation as universal. Claims about deliberate censorship-evasion or cognitive engineering require scholarly support. |
| Balay Balan | Sufi history, constructed language, letter mysticism and cultural exchange | Verify name/transliteration, attribution, date, grammar and historical context through specialist scholarship. Do not repeat a precise origin story without evidence. |
| Language of the Birds | Cross-cultural symbolism, poetry, Sufism, scripture, alchemy and human/nonhuman communication | Treat it as a family of motifs or interpretations unless evidence supports one continuous language. Distinguish the Qur'anic story of Solomon from later alchemical and literary readings. |
| Senzar | Modern esotericism, Theosophy, invented antiquity and authority | Explain that it is a Theosophical claim associated with Blavatsky; do not imply a verifiable ancient corpus or extraterrestrial origin without evidence. |
| Angelic alphabets | Renaissance occultism, alphabets, cryptographic scripts and the history of print | Verify Agrippa's text, the named alphabets, their forms and their use. Claims that inscriptions can alter weather, fate or probability are beliefs, not empirically established capabilities. |

### 16.1 Specific caution about the transcript's rhetorical style

The transcript uses highly confident phrases such as “cosmic entities,” “molecular structure,” “unlock multi-dimensional portals,” “neurological resonances,” “data compression technology,” “hack the probabilities of fate” and “download the visual ideogram matrix.” These are dramatic phrasings, not self-validating evidence.

XYZ Explainer must not reproduce this style of certainty merely because it sounds impressive. For every such statement, the research agent must determine whether it is:

- A direct quotation from an identifiable source.
- A belief held by a named tradition or practitioner.
- A modern interpretation by a named writer.
- A metaphor or analogy.
- A disputed claim.
- An unsupported embellishment that should be removed.

A better XYZ Explainer line is often more interesting because it is precise: “Practitioners believed the letters could do this; the historical record shows how the system was used, but it does not establish the supernatural effect.”

---

## 17. Reusable agent operating procedure

This is the required execution order for any coding/research agent using this bible.

### Phase 1 — Load the channel rules

1. Read this entire document.
2. Inspect existing project code, templates, idea ledger, prior episodes and available tools.
3. Identify the working directory, installed dependencies, browser capabilities, render engine and any user constraints.
4. Do not overwrite working project files without understanding their role.

### Phase 2 — Generate and select an original topic

1. Research the current topic landscape.
2. Generate at least 20 raw ideas across multiple pillars.
3. Run the originality and feasibility score.
4. Compare shortlisted ideas to the last 12 published/greenlit concepts.
5. Select a topic with a distinct question and enough evidence/assets.
6. Record the decision and alternatives in the idea ledger.

### Phase 3 — Research and verify

1. Build the bibliography and source ledger.
2. Find primary material and scholarly analysis.
3. Build the claim ledger.
4. Resolve contradictions and identify uncertainty.
5. Reject or reframe claims that cannot be supported.
6. Produce a short research brief and a clear thesis.

### Phase 4 — Write the original script

1. Design the narrative structure.
2. Draft the cold open and chapter progression.
3. Write narration in the defined sarcastic Gen Z-aware voice.
4. Add pronunciation notes and visual cues.
5. Conduct a claim-by-claim fact-check pass.
6. Conduct a spoken-language/humour pass.
7. Estimate runtime from word count; revise for clarity, not filler.

### Phase 5 — Source and clear assets

1. Search public museum, archive, library and research collections.
2. Open item-level source records.
3. Verify file availability, resolution, creator, licence and required attribution.
4. Download permitted assets and retain originals.
5. Make working derivatives and record all modifications.
6. Create missing explanatory diagrams as original graphics.

### Phase 6 — Storyboard

1. Align narration to timecodes.
2. Assign a visual to every major information unit.
3. Use a new chapter title and emblem in the persistent header for each chapter.
4. Keep the main stage image-led and uncluttered.
5. Mark all cuts, fades, pans, zooms, annotations and text.
6. Check that the visual never claims more than the narration or source.

### Phase 7 — Build and render

1. Use the established reusable video template.
2. Compose the header strip and main black stage as reusable components.
3. Add assets with correct fitting and positioning.
4. Add optional subtle motion only where useful.
5. Sync the final narration and music.
6. Render a low-cost preview first, inspect it, then render the final master.

### Phase 8 — QA and package

1. Run research, originality, asset-rights, visual, narration and render gates.
2. Inspect representative frames from every chapter and the complete video playback.
3. Fix failures and rerender.
4. Export MP4, subtitles, thumbnail, title, description, chapters, source credits and final report.
5. Update the idea ledger and episode index.
6. State honestly what is complete and what could not be verified or rendered.

**Do not skip phases to make a fast but weak video.**

---

## 18. Required deliverables for every episode

Every episode folder should contain the following before the agent reports completion:

1. `idea-card.md` — why this idea is original and why it was selected.
2. `research.md` — researched context, chronology, scholarly disagreements and thesis.
3. `sources.json` or `sources.md` — source metadata and URLs.
4. `claims.json` or `claims.md` — every substantive script claim and its support.
5. `script.md` — final narration, chapters and pronunciation notes.
6. `storyboard.json` or `storyboard.md` — timed scene plan.
7. `asset-ledger.json` or `asset-ledger.md` — every image, diagram, audio asset, rights note and credit.
8. `credits.md` — concise human-readable source and asset credits.
9. `captions.srt` or equivalent — subtitles where supported.
10. `thumbnail.png` or layered thumbnail project — an original thumbnail.
11. `final.mp4` — final rendered video.
12. `qa-report.md` — checks performed, issues found, fixes and remaining limitations.

If the agent cannot create one of these outputs because a required tool or permission is unavailable, it must explicitly identify the missing item. Never create empty placeholder files and call the episode complete.

---

## 19. Reusable master prompt for a coding agent

The following is the concise command to use alongside this bible when starting a new episode. The channel bible remains the authority; this prompt activates the workflow.

> You are the research, editorial and video-production agent for XYZ Explainer. Read `XYZ_EXPLAINER_CHANNEL_BIBLE.md` in full before doing anything. Follow its niche, visual system, narration personality, originality rules, evidence standards, asset-rights rules and QA gates.
>
> Your task is to independently discover a fresh episode idea, validate that it is not repetitive, research it using public sources and an available browser, build a claim ledger, write an original sarcastic-but-intelligent Gen Z-aware narration, find properly licensed archival visuals, create a timed storyboard, produce the video using the established white chapter-strip / black evidence-stage format, render the final 1080p master and package all source/credit/QA materials.
>
> Do not copy the reference creator's script, exact topic sequence, graphics, images, icons, channel branding or distinctive phrasing. Reproduce only the high-level two-zone chapter layout and evidence-led visual grammar. Do not mistake a religious or esoteric claim for verified history. Do not use unsupported dramatic language. Every major factual claim must map to evidence. Every third-party asset must have an item-level source and a checked rights statement.
>
> Generate at least 20 topic concepts, score them, compare them against the existing idea ledger and choose the strongest eligible original topic. Unless I explicitly ask to approve the idea first, proceed with the selected concept without stopping for routine confirmation. Research thoroughly, then write, storyboard, render, inspect, correct and package. Do not say the video is complete until the MP4 and its QA evidence exist.
>
> Use the current project stack and available tools. Prefer Node.js/TypeScript, reusable components and Remotion/FFmpeg where appropriate. Use HTML/CSS/SVG for simple scenes and Three.js only when 3D adds explanatory value. Use a connected browser when available; otherwise use a documented permitted fallback. Do not invent tool capabilities, sources, licences or completed actions.

---

## 20. Final creative principles

1. **Curiosity first; certainty second.** A good question is more valuable than a fake revelation.
2. **Interdisciplinary, not unfocused.** Every episode must have one central question that gives its different subjects a reason to belong together.
3. **Evidence before atmosphere.** Archival imagery should support the point, not manufacture credibility.
4. **Sarcastic, not obnoxious.** The narrator is witty and modern, not a walking slang generator.
5. **Respectful, not reverential.** Ideas and institutions can be examined critically without mocking ordinary believers or communities.
6. **Distinctive, not derivative.** Borrow the reference's high-level format grammar, not its expressive identity or content.
7. **Simple frame, rich research.** The persistent chapter strip and black stage should make the episode recognisable; the depth comes from the story and evidence.
8. **Originality is a process.** Search, compare, score, record and reject repeated ideas.
9. **A complete video is a complete package.** Script, research, assets, credits, subtitles, thumbnail, final render and QA all matter.
10. **Never bluff.** When evidence, licensing, tool access or render quality cannot be confirmed, say so and choose a safer path.

---

## 21. The one-sentence north star

**XYZ Explainer explores the strange history of human ideas — from forgotten languages and ancient beliefs to philosophy, symbols, psychology and modern culture — with sharp humour, a curious mind, real evidence and a visual format that lets the story speak.**

*End of master channel bible.*

## 22. Measured reference addendum (30 Nov 2026)

`studio/REFERENCE-DEEP-DIVE.md` records direct measurements of the reference thumbnail and chapter frames. Binding corrections to this bible:

- Thumbnail grammar is a **pure white 2×5 icon grid** (circles ≈17% width, ~10 px black rims, intricate black line-art glyphs, flat saturated fills, marker-font labels, **no title text**). This supersedes the older "one main subject" thumbnail advice for list-collection episodes.
- The chapter still is scaled to **fill the full stage height** (877 px at 1080; a 16:9 still becomes 1559×877, width by aspect, centred, flush to the bottom edge) — the 44% and 61% width figures were measurement artefacts.
- A chapter contains **7–9 stills of 8–14 s**, hard-cut on VO units; the 2×5 roster card reappears for 1.5–2.2 s at every chapter start with the current item highlighted.
- Reaction/pop-culture layer: narration may use analogies and reaction beats; on-screen reactions are original flat house-style cards. Meme formats may be discovered on sites such as memes.co.in, but third-party meme images must not be embedded without a verified licence — redraw them.
- A narrow LAW 1 exception permits original flat icon/glyph art generated locally with ComfyUI + SDXS-512 Q8_0 (AGENTS.md §8.1); it is logged in the credits CSV and never depicts a real person or purported evidence.
