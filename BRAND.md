# BRAND.md

What `brand/` holds and how it becomes the site. `brand/` is **notes in
markdown**, nothing else, in the shape the `brand` skill writes. The
website ships a starter set with lines still "to fill"; the AI fills them
with the `brand` skill, then reads the notes and sets the site from them.

## The folder

```
brand/
  positioning.md       what the business does, for whom, what makes it different;
                       the name as it should appear, the tagline, a description
                       (contact details and social links are facts, in public/business.md)
  voice.md             the tone, what the business calls its services, and the
                       words customers use for the problem
  audience.md          the actual people who arrive and what convinces them
  visual-identity.md   colours as 6-digit hex and where each is used, the fonts,
                       the logo files, the photography style
  logo/                the logo files (svg preferred), served at /brand/logo/<file>
  images.md            the business's best real photos (in static/images/), each described
  <anything>.md        further notes are welcome and read as context
```

The site never reads these files at runtime. They are the AI's input.

## What the AI sets from them

Two files, in this order, whenever the brand changes:

1. **`design/system.yaml`**: the colours from `visual-identity.md` assigned
   to *roles* (which brand colour is the accent, the night ground, the
   secondary ink), and the two font families; then `npm run apply-design`, which writes
   `styles/theme.css` and `DESIGN.md`. A brand colour that fails 4.5:1 as
   text gets a different role, never a squint; `npm run check:design` measures the
   pairs.
2. **`src/site.ts`**: the tagline, description, locale and logo file,
   from `positioning.md` and `visual-identity.md`. The name, contact
   details and social links come from `public/business.md`, and the fonts' link
   from the record (`npm run apply-design` writes `src/fonts.ts`; self-hosted
   fonts go in `static/fonts/` with `@font-face` in `styles/input.css`).

Then the pages, through the `design` and `writing` skills, with
`voice.md` for the voice.

## Filling the folder

The `brand` skill fills `brand/` from whatever the owner gives you (a
crawl of their site, a chat, a document, a social profile), citing each
line. Then set the site from it as above.

Nothing in `brand/` is secret. Credentials never belong here.
