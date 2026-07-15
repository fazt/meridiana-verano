# Meridiana — design brief

## Design read

For someone dressing for the hottest hours of the year: a Mediterranean summer
label that treats hard light as the material it works with. Register is precise
and dry, not breezy or nostalgic. The visitor should feel they are reading an
instrument, not browsing a boutique.

## Concept spine

**The site is a sundial.** A *meridiana* is the meridian line laid into cathedral
floors to catch the noon sun: an instrument that measures light by the shadow it
throws. The page is that instrument. Garments are shown by how they behave under
the sun, a hairline meridian rail runs the page edge with hour marks, and the
visitor's own pointer is the light source. Spine from the boards list:
**tool / precision instrument**.

## Delivery tier

**cinema.** Marketing/brand target, Lenis + GSAP ScrollTrigger, Tier-1 hero
mechanic, scroll chapters.

## Locked palette

| token | hex | role |
|---|---|---|
| `--chalk` | `#e8eaee` | limewash wall in shade, page ground |
| `--chalk-lit` | `#f7f8fa` | sunlit wall, raised surfaces |
| `--ink` | `#101426` | deep blue-black, all body/display type |
| `--ultramarine` | `#2438c0` | THE accent, single, page-wide |
| `--ultramarine-deep` | `#161f6b` | shadow depth, CTA block ground |

**Defense:** in hard summer sun everything bleaches except the shadow, which goes
ultramarine because it is lit by sky alone. The brand is that one blue against
limewash. The palette is the physics of the concept spine, not decoration.

**Ban clearance:** page ground is light chalk, so the near-black + neon-blue ban
does not apply; `#2438c0` measures hue 232° (blue, not the banned violet family),
saturation 68% (under the 80% ceiling), and is matte, never a glow. No beige,
no brass, no amber, no graphite.

## Locked type

- **Display: Cabinet Grotesk** (Fontshare). Expressive grotesk with wide
  apertures and engraved-scale geometry, which reads as instrument markings.
- **Body/UI: Inter Tight** (Google Fonts), tabular numerals for the hour marks
  and prices.
- No serif: the brand is a working instrument, not a heritage house. No third
  family; the rail numerals use Inter Tight tabular, not a mono.

## Tier-1 technique

**B2 — Grade-shift interaction pair.** Two renders of the SAME hero composition:
one under full noon sun on a bleached limewash wall, one with the sun gone and
the wall fallen to deep ultramarine shade. The sunlit grade is the base; the
shaded grade rides on top through a pointer-driven radial mask, so a pool of
shade follows the visitor's pointer across the wall.

**Direction (revised in Phase 3, was: shade base with a sun spotlight).** Two
reasons to invert it. First, contrast: the hero's ink headline sits bottom-left
over the wall, and a shade base puts ink type on `#161f6b`, which fails WCAG AA.
With a sunlit base the type always has bleached chalk behind it, exactly as
board 1 draws it. Second, concept: with the pointer casting the shadow rather
than the light, the visitor becomes the GNOMON, and the mechanic states the
headline back verbatim. "El verano se mide por su sombra" is the shadow they are
dragging.

**Why this spine:** the site is an instrument that measures the sun by reading
its shadow, and this mechanic hands the visitor the shadow-caster. Their input IS
the gnomon, and the garment visibly changes character as the shade crosses it.
The mechanic is the subject.

**Text-zone clamp (hard).** The pointer maps to `--sx` clamped to 34..96 and
`--sy` to 22..78, so the pool of shade never reaches the bottom-left type. The
pool still tracks the pointer everywhere on the hero, so it never reads as dead;
it simply cannot darken the copy underneath itself.

**Cinema compliance:** an interactive layered-depth technique, driven by user
input every frame. No autoplay loop anywhere on the page.

**Mobile / reduced-motion degradation:** on coarse pointers the sweep rebinds to
scroll progress across the hero (scroll drags the shade), held to the upper right
so the bottom-anchored copy stays lit. Reduced motion renders the sunlit grade,
composed and static, with no mask and no pin.

## Anti-convergence ledger

First website build in this session, so all six axes are derived from the material
world the business actually touches (limewash plaster, linen weave, raffia, salt,
sea, cast shadow):

1. **Palette family** — chalk limewash + ultramarine shadow (light physics).
2. **Type pairing** — Cabinet Grotesk + Inter Tight.
3. **Hero architecture** — massive image-first, image-as-canvas, restrained text
   bottom-left. Explicitly not left-text/right-image.
4. **Tier-1** — B2 grade-shift interaction pair.
5. **CTA garment set** — six distinct garments, listed below, zero overlap.
6. **Corner/border language** — all-sharp, radius 0 everywhere, hairline rules.
   An instrument has no rounded corners and the meridian line is a hairline.

## Combinatorial pick (held across all boards)

- **Theme paradigm:** Pristine Light (limewash chalk, deep ink), twisted by
  ultramarine shadow rather than neutral grey shadow.
- **Background character:** tactile material texture (limewash plaster grain).
- **Typography character:** expressive display (Cabinet-like).
- **Hero architecture:** massive image-first with restrained text.
- **Section system:** asymmetric premium flow.
- **Signature components (4):** diagonal staggered masonry · off-grid editorial ·
  layered image crop frames · vertical rhythm lines.
- **Narrative spine:** tool / precision instrument.
- **Second-read moment (once):** narrow vertical side-rail note. A hairline
  meridian rail down the left page edge, ticked with the hours of a summer day,
  its marker tracking scroll position. Placed once, page-wide.

## Section plan

| # | section | layout family | composition anchor | eyebrow |
|---|---|---|---|---|
| 1 | Hero | image-as-canvas | bottom-left over image | no |
| 2 | Colección (6 products) | diagonal staggered masonry | top-left lead | yes (1) |
| 3 | Materiales | off-grid editorial split | off-grid offset | no |
| 4 | Lookbook | horizontal cinema rail | stacked | no |
| 5 | Accesorios | gapless bento | centered statement | no |
| 6 | Newsletter | full-bleed ultramarine block | inverted classic | no |

Six sections, six distinct families, no consecutive repeats. Six distinct anchors.
Eyebrow budget is ceil(6/3) = 2; one is used.

**Mobile collapse:** grid 3-col → 2-col → 1-col with stagger offsets zeroed below
`md`; materials split stacks image-over-text; rail becomes swipeable overflow;
bento collapses to a single column in source order.

## Asset plan

- **Hero interaction pair:** `hero-shade` + `hero-sun`, identical composition,
  re-graded from the same base so the mask crossfade registers.
- **Section plates:** limewash plaster macro, linen weave macro.
- **Content imagery:** 6 product shots (one per grid item), 3 lookbook frames,
  1 accessories lifestyle plate.
- **Custom icon set:** 6 hairline glyphs (sun, gnomon, weave, shipping, returns,
  sizing) in ultramarine on a shared grid, background-removed.
- **Logo family:** meridian monogram + wordmark, favicon kit derived from it.
- **OG / launch cover:** branded 3:2 cover plus the capsule-masked OG card.
- **No hero video:** the Tier-1 is B2, so there is no film to scrub and no loop.

## CTA inventory

Each CTA is its own component with its own interaction identity. There is no
site-wide button utility class.

| CTA | label | garment | interaction identity |
|---|---|---|---|
| Nav | Ver la colección | `CtaTick` | compact text with a gnomon tick that casts a shadow on hover |
| Hero primary | Ver la colección | `CtaSlab` | solid ultramarine slab, light sweep crossing it on hover |
| Hero secondary | Lookbook | `CtaBracket` | viewfinder brackets, cut like hour marks, close around the label on hover |
| Lookbook frame | Ver look | `CtaFramed` | framed block over image on a scrim that holds AA contrast |
| Newsletter | Suscribirme | `CtaInline` | inline submit inside the field, chalk on ultramarine |

**Rationed-garment budget (revised in Phase 3).** The catalog rations the
drawing underline, the hover flood-fill, and the framed block to ONE per page
combined. The first draft of this inventory spent all three, which is a gate
failure. `CtaFramed` keeps the single allowance, because board 4 draws that
garment literally. The other two were replaced rather than restyled:

- The hero secondary's drawing underline became `CtaBracket`, a viewfinder from
  the catalog list, re-expressed as the hour marks cut into a dial.
- The product card's flood-fill ghost was **removed outright**, not swapped.
  Board 2 draws no button on the card, there is no cart behind it, and an
  "Añadir" that adds nothing is a promise the page cannot keep. The card's own
  surface is the affordance: the image lifts on hover and the whole card is the
  target. The inventory is five CTAs, not six.

Label discipline: "Ver la colección" is the single browse-intent label, reused in
nav and hero as the copy rule requires; the garments differ, the words do not.

## Copy rules honored

Spanish throughout. Zero em-dashes and zero en-dash separators. Hero headline is
7 words, subtext 14. Invented product facts (names, materials, prices in EUR) are
catalog data for a fictional label and are kept internally consistent; no invented
performance or social-proof stats anywhere.
