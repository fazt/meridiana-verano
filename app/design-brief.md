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

**A1 — Single-shot hero scrub.** A ~5s cut-free film generated from the approved
hero still (`seedance_2_0`, the still fed in as `--start-image`): the camera
pushes in almost imperceptibly while the sun descends, so the man's hard
ultramarine cast shadow lengthens and swings across the limewash. Cut to 101
frames at 20fps and bound to the hero's scroll progress on a canvas, so the
visitor's scroll literally plays the film.

**Revised (Phase 7, was: B2 grade-shift interaction pair).** The user asked for a
hero video, and one Tier-1 per page means the pointer-driven shade pool and a
film cannot both carry the hero. The scrub wins on its own merits: it is what
`asset-system.md` §7 prescribes for cinema tier, and it pays the spine off harder
than B2 did. Scrolling now advances TIME, the sun moves because time moves, and
the page becomes the sundial rather than merely depicting one. B2's pointer
mask, `hero-shade`, and `useSunSweep` are removed rather than left dormant.

**Why this spine:** a meridiana measures the sun by the shadow it throws, and a
sundial only reads if time passes. Scroll is the visitor's control over time
here; the shadow answers to it. The mechanic is the instrument working.

**Text-zone protection (hard, carried over from B2).** The film was re-rolled
with the framing named explicitly: the shadow stays inside the right two thirds
and the left third holds clean bleached plaster from frame 1 to frame 101. The
ink headline therefore has chalk behind it at every point of the scrub, not just
at rest. The first take was rejected for two faults, a grey cast shadow (against
the locked palette's whole defense) and a silhouette sweeping the type zone.

**Cinema compliance:** the interactive scrub, driven by scroll every frame. No
autoplay loop anywhere on the page.

**No pin (deliberate).** The scrub binds to the hero's own 100dvh of scroll
(`start: top top`, `end: bottom top`). No GSAP pin and no sticky wrapper, so no
pin-spacer and no dead band in a full-page screenshot.

**Reduced motion / no JS:** the hero's `<img>` of the approved still is the base
layer and always renders; the canvas paints over it only once frames load. With
reduced motion nothing is fetched and the composed still is what you get.

## Anti-convergence ledger

First website build in this session, so all six axes are derived from the material
world the business actually touches (limewash plaster, linen weave, raffia, salt,
sea, cast shadow):

1. **Palette family** — chalk limewash + ultramarine shadow (light physics).
2. **Type pairing** — Cabinet Grotesk + Inter Tight.
3. **Hero architecture** — massive image-first, image-as-canvas, restrained text
   bottom-left. Explicitly not left-text/right-image.
4. **Tier-1** — A1 single-shot hero scrub.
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

**Hero text elements (4, at the cap).** Brand strip, headline, subline, CTA row.
The brand name sits on the empty left half of the wall as painted signage,
wide-tracked and airy so it reads as identity rather than as a second headline
competing with the display type below it. It is a brand strip, not an eyebrow,
so it does not spend from the eyebrow budget. The nav consequently carries the
monogram alone: the same word stacked twice down one column reads as a mistake.

**Mobile collapse:** grid 3-col → 2-col → 1-col with stagger offsets zeroed below
`md`; materials split stacks image-over-text; rail becomes swipeable overflow;
bento collapses to a single column in source order.

## Routes (added Phase 8)

The site grew from one page to a small catalog. Same brand, same palette, same
corner language; the home keeps its six-section pipeline and hands off.

| Route | Role |
|---|---|
| `/` | The six-section landing page. Shows six of the twelve pieces, then bands out to the catalog. |
| `/tienda` | The full twelve, with type and material filters and a text search. |
| `/tienda/$slug` | One piece: both views, the spec, sizes, care, and three more from its own drawer. |

**Filters live in the URL, not in state.** `validateSearch` parses `q`,
`categoria` and `material`, so the server renders the filtered result on first
paint, a filtered view is a shareable link, and the back button walks the filter
history. Verified against the built Worker: `?material=Lino` returns exactly the
four linen pieces in the server's own HTML, and an impossible combination
server-renders the composed empty state.

## Backend (added Phase 9)

The catalog stopped being a file and became a database, because the site now has
an admin panel and something to persist.

**Supabase, not D1.** Asked for by name. The Worker talks to Postgres over HTTP;
the platform's D1 binding stays unused and `app.manifest.json` keeps everything
off.

**The Worker holds the publishable key and nothing else.** No service-role key
exists anywhere in the app. That is deliberate: with a service key, a bug in a
handler could read any table, and the code would be the only thing standing
between a mistake and the whole database. Instead every rule is RLS in Postgres,
so the app cannot grant itself permissions it was not given:

- the public reads published catalog rows, and may insert a newsletter address;
- the newsletter list is unreadable except to an admin, or the public key would
  be an email dump;
- `admin_emails` has RLS on and zero policies, so it is invisible through the API;
- writes require `is_admin()`, checked against the caller's own JWT.

Verified against the live project: a registered `cliente` cannot promote itself,
cannot edit a price, and cannot read a subscriber. An admin can do all three.

**The role is seeded by email, not chosen at signup.** `admin_emails` holds
`fazt@faztweb.com`; a trigger reads it when the account is created. Nothing a
client sends can influence the role, and `profiles` grants no self-update of it.

**Sessions are httpOnly cookies written by the server.** `@supabase/ssr` through
TanStack's cookie helpers, so no token is ever in `localStorage` for a script to
find. `currentUser()` calls `getUser()` (revalidates) rather than `getSession()`
(trusts the cookie), and short-circuits with no network call when no auth cookie
is present, which is almost every visit.

**Email confirmation is OFF** (`enable_confirmations = false`, pushed via
`supabase config push`). A tradeoff, stated plainly: the project has no SMTP, and
Supabase's built-in mailer was already rate-limiting a brand-new project, so
confirmation-on meant nobody could ever finish registering, the admin included.
The cost is that an address is unverified until real email is configured.

**Latency.** The database is in sa-east-1 and the Worker is on the edge, so every
render pays a round trip. Reads are issued in parallel per route to make it one
trip rather than several. A cache would be the next move if this ever mattered.

**Nav variants.** `SiteNav` is one component with two faces: `overlay` on the
home (mark only, since the hero's wall carries the name) and ruled/in-flow
everywhere else (wordmark, since nothing else carries it there).

**Nav mobile collapse.** The two section anchors drop below `md`; the catalog CTA
does not. Hiding the CTA too, as the first pass did, left phones with no route to
`/tienda` at all once the catalog stopped being a scroll target on the home page.
Three destinations do not earn a hamburger, and the footer already lists the
anchors, so the compact tick simply stays.

**Site-wide chrome.** `SmoothScroll` and `MeridianRail` moved to `__root`, so
the catalog cannot drift into feeling like a different site.

## Asset plan

- **Hero still:** `hero-sun`, the base layer and the scrub's poster.
- **Hero film:** ~5s `seedance_2_0` clip from that still, cut to 101 webp frames
  at 20fps in `public/frames/hero/` (~4.4MB).
- **Section plates:** limewash plaster macro, linen weave macro.
- **Content imagery:** 6 product shots (one per grid item), 3 lookbook frames,
  1 accessories lifestyle plate.
- **Custom icon set:** 6 hairline glyphs (sun, gnomon, weave, shipping, returns,
  sizing) in ultramarine on a shared grid, background-removed.
- **Logo family:** meridian monogram + wordmark, favicon kit derived from it.
- **OG / launch cover:** branded 3:2 cover plus the capsule-masked OG card.
- **No ambient loop:** the film exists only as scrub frames. Nothing on the page
  plays on its own.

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
