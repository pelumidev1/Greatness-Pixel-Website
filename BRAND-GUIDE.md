# Greatness Pixel — Proposed Brand Guide

## Brand idea

**Make it feel like a memory.**

Greatness Pixel makes images that are more than record-keeping. The work turns a person, ceremony, or campaign into an atmosphere: intentional light, rich colour, elegant styling, and a frame worth returning to.

## Positioning

**For** people and brands who want their moments to feel considered, rather than merely documented, **Greatness Pixel** creates cinematic portraiture, fashion imagery, and cultural stories with warmth and precision.

## Brand personality

| Trait | What it looks like |
| --- | --- |
| Cinematic | Warm light, deep shadows, deliberate framing |
| Refined | Space, restraint, clean typography, impeccable finish |
| Warm | Human portraits, inviting language, rich earth tones |
| Self-assured | Short, clear statements; never over-explains |
| Culturally alive | Celebrates fashion, identity, ceremony, and colour |

## Voice

**Tone:** evocative, direct, observant, and never generic.

Use short sentences with emotional weight. Describe what a photograph preserves—not just what it depicts.

**Say:**

- “A frame with feeling.”
- “Bring your story.”
- “Made to remain.”
- “Portraits with a pulse.”

**Avoid:**

- “Capturing memories” as a default claim
- Excessive superlatives or flowery copy
- Generic event-photography jargon

## Core messaging

| Moment | Recommended message |
| --- | --- |
| Homepage hero | Make it feel like a memory. |
| About | Not just what it looked like. What it felt like. |
| Services | Every good story needs an atmosphere. |
| Contact | Let’s make something lasting. |
| Social bio | Cinematic portraits, fashion & culture. Lagos / worldwide. |

## Colour system

| Role | Name | Hex |
| --- | --- | --- |
| Primary dark | Ink | `#11100E` |
| Primary light | Warm Paper | `#E8E5DF` |
| Accent | Greatness Scarlet | `#D73A24` |
| Supporting neutral | Paper Deep | `#D8D4CD` |
| Supporting dark | Studio Umber | `#6A2D10` |

Use scarlet sparingly: calls to action, energetic emphasis, and small brand moments. Let ink and warm paper do most of the work.

## Typography

| Use | Typeface | Notes |
| --- | --- | --- |
| Display | Instrument Serif | Editorial, intimate, expressive; use sentence case and generous scale |
| UI and body | DM Sans | Clear, contemporary, human |
| Labels and metadata | DM Mono | Small uppercase labels, dates, credits, and navigation |

Fallback system: `Georgia, serif` for display; `Arial, sans-serif` for body; `monospace` for metadata.

## Logo system

The identity is deliberately typographic. The wordmark is confident, compact, and avoids a decorative camera icon—letting the photography carry the visual theatre.

Available marks in [`brand-assets/`](brand-assets):

**Approved primary lockup** — the locked mark, 1240 × 270, transparent ground, text outlined:

- [`greatness-pixel-primary-lockup.svg`](brand-assets/greatness-pixel-primary-lockup.svg) — Ink `#11100E`, for warm paper and other light grounds
- [`greatness-pixel-primary-lockup-reverse.svg`](brand-assets/greatness-pixel-primary-lockup-reverse.svg) — Warm Paper `#E8E5DF`, for Ink fields and dark photography

The two are geometrically identical and differ only in fill colour. Both follow the clear-space rule below.

**Approved monogram mark** — the `GP` monogram alone, 212 × 136, transparent ground:

- [`greatness-pixel-monogram-mark.svg`](brand-assets/greatness-pixel-monogram-mark.svg) — Ink `#11100E`, for warm paper and other light grounds
- [`greatness-pixel-monogram-mark-reverse.svg`](brand-assets/greatness-pixel-monogram-mark-reverse.svg) — Warm Paper `#E8E5DF`, for Ink fields and dark photography

Both are extracted verbatim from the approved lockup — the four paths and the `translate(64 40)` transform are byte-identical to `gp-monogram` inside it, windowed by `viewBox="72 72 212 136"`. The monogram is never redrawn, re-traced, or re-exported; if the lockup ever changes, re-extract rather than edit.

Use the monogram alone only where the full lockup cannot meet its minimum size — square tiles, avatars, favicons — never as a decorative alternative to the lockup on surfaces that have room for it.

**Earlier marks — superseded.** Every asset below still embeds the pre-approval wordmark (Arial, negative tracking, scarlet square between the two words). None of them match the locked lockup. Migration status:

| Legacy asset | Ground behind logo | Replace with | Status |
| --- | --- | --- | --- |
| `greatness-pixel-wordmark-ink.svg` | Warm Paper | primary lockup | **Done** — file now holds the approved primary |
| `greatness-pixel-wordmark-paper.svg` | Ink | reverse lockup | **Done** — file now holds the approved reverse |
| `greatness-pixel-monogram.svg` | Scarlet | monogram mark | Ready to rebuild — Scarlet ground still unresolved |
| `greatness-pixel-logo-suite.svg` | Mixed, 4 panels | primary + reverse + monogram mark | Ready to rebuild — panel 03 Scarlet still unresolved |
| `greatness-pixel-business-card.svg` | Front Ink / back Paper | reverse (front) + primary (back) | Swap both faces — margins are tight, re-check clear space |
| `greatness-pixel-email-signature.svg` | Warm Paper | primary lockup + monogram mark | Swap — the Ink `G` tile needs a clear-space ruling first |
| `greatness-pixel-instagram-post-template.svg` | Ink | reverse lockup | Swap **and reposition** — see minimum size |
| `greatness-pixel-instagram-story-template.svg` | Warm Paper | primary lockup | Swap **and reposition** — see minimum size |

**Minimum lockup size.** The `PHOTOGRAPHY` descriptor is 8.9% of the canvas height, so the lockup must be placed at **≥ 310 pt wide** for a 6 pt descriptor, and **≥ 413 pt** for a comfortable 8 pt. Below that the descriptor stops being readable. Both Instagram templates currently place their logo at 254–267 pt wide and must grow it — which in turn pushes them past the clear space available above the mark, so the header has to move as well.

**The three square placements.** None can take the lockup — at 4.59:1 it cannot fill a square without breaking clear space, and its descriptor falls below the 6 pt floor at these sizes. All three take the monogram mark instead:

| Placement | Canvas | Clear space needed | Status |
| --- | --- | --- | --- |
| `greatness-pixel-monogram.svg` — 1:1 social and avatar mark | 1080 × 1080 | 136 pt → min square **484 × 484**; mark fills 43.8% at 1080 | Unblocked |
| `greatness-pixel-logo-suite.svg` — panel 04 specimen | panel 810 × 380 at (900, 880) | 260 pt specimen needs 260 pt clear, exceeding the 380 pt panel | Unblocked — panel must grow or specimen shrink |
| `greatness-pixel-email-signature.svg` — Ink `G` tile | 334 × 334 at (48, 48) | fitted mark leaves only 61 pt, short of the 136 pt rule | **Open** — needs a ruling |

For the avatar, note that circle-cropping removes roughly 29% of the square's corners, so the safe zone is tighter than the clear-space figure alone suggests.

The open question on the `G` tile: either the tile grows to 484 × 484, or the clear-space rule is formally relaxed for contained tiles where a field edge — not open layout — supplies the separation. Until that is decided, leave the tile as it is.

**Scarlet grounds are unresolved.** On `#D73A24`, the primary reads 4.09:1 and the reverse 3.70:1 — both under 4.5:1. Prefer the primary if a Scarlet field is kept, and treat the descriptor as text when judging legibility.

### Logo rules

- **Clear space.** Reserve a margin on all four sides equal to the height of the monogram's `G` — the `g-open-ring` path in the approved lockup. That G is **136 pt** tall on the native 1240 × 270 artboard, which is also the full height of the artwork, so the rule simplifies to: **clear space on every side equals the height of the lockup itself.** It scales with the mark — at any rendered lockup height *h*, reserve *h* of empty space on all sides.
- **The SVG does not include clear space.** Inside `brand-assets/greatness-pixel-primary-lockup.svg` the artwork sits on margins of L 72 / T 72 / R 99.2 / B 62 pt — asymmetric, and well short of the required 136 pt. Treat the file as artwork only: add clear space in the surrounding layout, and never rely on the artboard padding to supply it.
- **Approved marks ship as artwork only.** Every approved file is cropped to the artwork with no built-in padding — the monogram mark's canvas is exactly its 212 × 136 bounds. Clear space is always supplied by the surrounding layout, never by the file. A file is therefore not a composition: an avatar, tile, or social export is a separate asset built on top of a mark.
- Use Ink on warm paper and Paper on dark photography.
- Use the Scarlet underscore only as an accent; do not recolour the whole mark scarlet.
- Never stretch, add drop shadows, or place a busy photo directly behind the ink logo without a paper field.

## Graphic language

- Full-bleed images and considered cropping
- Quiet, mono labels as an editorial index
- A single circular “look closer” device for occasional emphasis
- Fine rules, generous spacing, no heavy boxes or gradients
- Texture may be a subtle photographic grain, never a loud overlay

## Collateral direction

The kit includes a print-ready visual concept for a business card in [`brand-assets/greatness-pixel-business-card.svg`](brand-assets/greatness-pixel-business-card.svg).

**Front:** Ink field and reverse wordmark — tactile, confident, memorable.

**Back:** Warm paper field with a concise contact layout. Update the placeholder contact details before printing.

### Social and correspondence assets

- `greatness-pixel-instagram-post-template.svg` — 4:5 grid-post composition
- `greatness-pixel-instagram-story-template.svg` — 9:16 story composition
- `greatness-pixel-email-signature.svg` — a design reference for email setup

These use the supplied photography and are ready to open in Figma, Illustrator, Canva, or a browser for visual reference. Replace the project image/copy for each new post while preserving the logo position, margins, and type hierarchy.

## Usage examples

| Surface | Direction |
| --- | --- |
| Website | Ink ground, giant serif headlines, work leads |
| Instagram covers | One image, compact wordmark, small mono project label |
| Client decks | Warm paper field, one scarlet page marker, generous image scale |
| Business cards | Ink front, paper back, no additional photography required |
| Watermark | Small Paper wordmark at 60–80% opacity, bottom-right only when needed |

## Notes before finalizing

This is a proposed identity system drawn from the portfolio’s art direction and supplied work. The final production logo should be reviewed against the photographer’s preferred name spelling, contact information, business registration name, and any existing visual assets before formal rollout.
