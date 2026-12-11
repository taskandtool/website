---
name: new-site
description: "Builds a business's website from a visual reference: their own site, a site they like, or a system from the design library. Use for \"build me a site\", \"build me a homepage\", \"redesign my site\", \"copy this site\", \"I like this site\" or \"make me an example site for a roofer\". Not for reading their old site into the notes (migrate-site)."
---

# New site

Build the homepage first and show it: most owners judge a design by looking
at it. Build the rest of the site when they want it.

Work in one pass: read what you need once, write the notes, the look and
the whole page, then check and look once, list everything wrong, and fix
the whole list in one go. Do not circle back to read or search again.

## 1. The reference

Every site here is built from something you can look at. Take the first of
these that applies:

1. **Their own site.** When the notes do not hold it yet, read it in with
   the `migrate-site` skill. Then redesign it: `raw/site/<host>/shots/` is
   how it looks today, and the new homepage carries each section the old
   one had. When the owner wants it moved page for page, keep its shape
   and build the pages in `site-map.md`.
2. **A site or page the owner points at** ("copy this page", "I like the
   menu on this one and the photos on that one"): `tt-crawl reference <url>
   --screenshots`, once per site, saves its screenshots and styles in
   `raw/external/<host>/` and prints where to look. Take its shape. Its
   words, pictures and logo belong to someone else. When the owner asked
   for a copy, copy the design.
3. **A system from the design library**
   (`.claude/skills/design/references/library.md`): pick the design
   system whose "For" fits the business and start from it.

## 2. The facts

The words come from the notes in `public/` and `brand/`. With no notes (a
new business), ask the owner what they want to say when one short question
covers it, and write a `NEED:` for each fact they have not given. When the
owner asks for a sample or an example business, make up its facts as the
`brand` skill's rules say: the services and what each costs, a guarantee
with its terms, who does the work, reviews. With no photographs of theirs,
find or generate pictures (the `images` skill generates).

## 3. The homepage

1. **The look,** with the `design` skill, from the reference.
2. **The page,** written whole from what `npm run list-parts` lists
   (`.claude/skills/pages/references/page-code.md`). The first screen is
   laid out as the record says. It holds the headline, three or four ticks
   that are reasons to choose them (the guarantee, the choices, who does the
   work, the price or the terms), and one button named for what the visitor
   gets ("Get a free estimate"), which goes to the form or the phone.
3. **Review, once:** `npm run check`, then the `design` skill's review
   gate, with the `writing` skill's cold read (a sub-agent) in the same
   list. Fix the whole list in one pass, and run `npm run check` once more.
4. **Commit, then show it:** commit first, so `git checkout` can bring back
   any version the owner saw. Then send each width's `page.jpg` from
   `tt-crawl shoot /` with `create-deliverables` (the `work` skill). Name
   the one or two things that would make it better: their own sharp
   photographs, a fact the site does not state.

Then follow the owner. For a small change, make the edit, run `tt-crawl
shoot` on the page, look once, and send the same deliverables. When they
want options, build each as the real page in turn, commit each, show them
side by side, and keep the one they pick.

## The whole site

When the owner wants the rest: finish the record (the `design` skill's
"When the site grows"), then plan and build the pages (the `pages` skill).

## Launch

When the owner asks: the `website` skill's "Before each deploy" (which
includes going live on their domain), then `npm run deploy`.
