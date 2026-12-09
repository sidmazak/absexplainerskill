# REACTIONS - <title>

Status: **no reactions planned** (`skip: true` in `reactions.mjs`).

A film may ship zero reactions. A fake reaction is never the fallback.

If this film does use reactions, replace this file with the plan table and
follow `studio/REACTIONS.md` + `.agents/skills/reaction-sourcing/SKILL.md`:

| # | time | mode | clip | anchor | dur | side/lane | why |
|---|------|------|------|--------|-----|-----------|-----|
| 1 | 00:48.2 | overlay | example-clip | S09 end | 2.6 s | right/high | the diagnosis lands; disbelief is the punchline |

Hard limits: 4.0 s max, 3.0 s target; an overlay is always muted (any clip,
audio stripped at prep); full-frame only for a clip whose dialogue is the
point, inside a real VO gap; always on a narration beat, never on victims;
credits-CSV row for every clip.

Gate: `bun studio/tools/reaction-audit.mjs --project .` -> `REACTION AUDIT OK`.
