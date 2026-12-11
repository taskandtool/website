# Writing the site's system record

`design/system.yaml` is the site's design system as one record, in the
design library's shape. `npm run apply-design` compiles it into `styles/theme.css`,
`DESIGN.md` and `src/fonts.ts`. No other file holds a design value. The
library's fourteen systems are in `records/` in this shape, with previews
in `library.md`. Read the closest one whole before writing. Each has enough
detail to rebuild a page from the record alone, and its `x_components`
have proof patterns to borrow (rating banners, review cards, logo bars).

## What the site's record holds

```
id, title, summary          the system's name and one sentence of what it is
identity                    subject, audience, one_job, direction, source, signature,
                            rejection, photography: from the homepage and the owner
tokens                      colors, typography, rounded, shadows, spacing, containers, easing
sections                    overview, colors, typography, components, layout,
                            elevation_and_depth, motion, responsive_behavior,
                            dos_and_donts (do/dont, each {rule, why}), known_gaps
x_invariants                the non-negotiables, split into style and accessible
x_declares                  the design hints this site uses on purpose
x_declares_reasons          one paragraph per declared name
x_imagery                   role, density, treatment, aspect ratios, captions, forbidden,
                            what happens with no photographs
x_emphasis                  how the one figure a page leads on is set
x_motion                    what moves and how: arrival, the signature gesture, hover, the reduced state
x_layout                    how any band of any page is laid out (below)
```

A record may also carry `x_components`, the component recipes it was
designed with.

## Tokens: the site's roles

The library names colours per system (`claret`, `cloth`, `wine`). The site
names them by role, because the layout, the components and
`styles/input.css` use these classes on every page. Define every role in
the record: `npm run apply-design` names any role the base stylesheet reads that
the record lacks, and `npm run check:design` names any class a page uses that no
token makes.

| Role | What it is | `restaurant-evening` would map |
|---|---|---|
| `canvas` | the page ground | `cloth` |
| `surface` | a raised card or framed visual | `cloth` |
| `panel` | the alternate band ground | `primary` (blush) |
| `night` | the dark ground: footer, statement bands | `claret` |
| `ink`, `ink-2`, `ink-3` | text on light grounds, three steps | `claret`, then by size |
| `night-ink`, `night-ink-2` | text on night | `cream` |
| `accent`, `accent-ink`, `accent-hover` | the action fill, its text, its hover | `primary`, `claret`, `primary-deep` |
| `line`, `line-strong`, `line-on-night` | hairlines | `line` |

Add a system's own extra colours (a star yellow, a second dark) under
their own names, with a sentence each in `sections.colors`. Typography
needs `display`, `section`, `title`, `lede`, `copy` and `label`; the family
of `display` becomes `font-display`, and the family of `copy` becomes
`font-body`. Spacing needs `section` and `lead`, containers `content` and
`wide`, rounded `control` and `card`, easing `soft` and `arrive`. Give a role the system has no use for
the nearest value anyway: the footer and the shared components use it.

## The bar

1. **Every value comes from the homepage the owner liked.** Read
   `src/pages/home.tsx` and the record's tokens. Keep the colours, sizes,
   radii and spacings the page uses. Remove a token it never uses, except
   the roles above.
2. **Every rule carries its reason** (`npm run apply-design` refuses a do or
   don't without its `why`). "Don't use shadows" is a preference. Give the
   reason: "Don't use shadows: depth here is the two paper tones, and a
   shadow reads as a third surface the system does not have." Then whoever
   builds the next page can apply the rule to a case you did not foresee.
3. **Colour has relief, and text is neutral.** Use a dark or saturated
   ground on about half the bands at most, and put at least one band on the
   opposite value. Set text on a coloured ground in the neutral, or in a
   deep shade of the ground's hue at 7:1 that looks like ink. Never use a
   mid tint of the same family. On a dark or coloured ground the accent is a
   fill, never text. `npm run check:design` hints at the first two (`dark-bands`,
   `same-hue-text`).
4. **The head is a shot list.** `x_layout.head.statement` says the media it
   needs (subject, orientation, where the subject sits, room left for the
   words), where the words go and how they stay readable, and the fallback
   when there is no such picture.
5. **Imagery and motion are always stated.** `x_imagery` says what role
   pictures play and what happens with none; `x_motion` says what moves,
   how (distance, time, order), and what reduced motion shows.
6. **Type has floors.** Body text at least 18px; section heads at least
   2.5 times the body.
7. **Every reference is written `{group.name}`** (`{colors.night}`,
   `{typography.title}`, `{spacing.section}`); `npm run apply-design` rejects one
   that does not resolve.

## x_layout: how bands look

`x_layout` says how a band of a given shape and count looks in this system.
It names no page type and says nothing about what goes where: that belongs
in the page's brief.

```yaml
x_layout:
  measure: { reading: "<ch, type token>", caption: "<ch>" }
  grid: { columns: 12, container: "", gutter: "", text_columns: "", media_columns: "" }
  rhythm: { section: "", group: "", item: "", element: "", separator: "space | rule | surface: how" }
  registers:   # by page mode
    persuasion: { head: statement, type: "", rhythm: "" }
    retrieval:  { head: plain, type: "", rhythm: "one step denser" }
    reading:    { head: plain, type: "", rhythm: "one column at measure.reading" }
  head: { statement: "", plain: "" }
  close: "the band that makes the page's last ask"
  shapes:      # each: as · look · counts (the arrangement for each number of items)
    items: {}  table: {}  facts: {}  qa: {}  people: {}  sequence: {}
    media_text: {}  gallery: {}  quote: {}  prose: {}  form: {}  index: {}
  focal: "what leads each band, and how the rest steps down"
  never: ["<a layout don't: why>"]
```

Plan for counts: six services, forty menu items and four people must each
come out right. For a count that divides badly (four people in three
columns), say what to do instead. The `home-services` record's `shapes` block is
the fullest example.

## A worked example: the identity

The identity, filled, for a made-up business (a cabinetry workshop):

```text
Subject:            Fitted kitchens and wardrobes, made and installed by Harlow Joinery
Audience:           Homeowners in Bristol renovating a kitchen, comparing three or four makers
One job:            Get a workshop visit booked
Direction:          Poster on a wall: the work said plainly, in heavy type, with black edges
Source:             The workshop's own job sheets and the hand-lettered boards outside it
Signature:          The hero block on a hard shadow with the giant word MADE in its foot
Rejection:          The kitchen-showroom site: soft photos, a centred slogan, three cards of services
Photography:        Three finished kitchens from this year
```

Everything on the page follows from those lines: the h1 is the owner's
claim in their words, the process is four rows because there are four
steps, and the signature motion is the button press. An identity that says "premium"
or "modern" needs rewriting.
