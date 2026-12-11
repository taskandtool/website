---
name: migrate-site
description: "Reads a business's existing website into this app's notes: its facts and proof, voice and look, photos and logo, and the list of its pages and URLs. Use for \"bring my site over\", \"get my content from my site\", or \"move my site here and keep every page\". Not for building or redesigning the site (new-site)."
---

# Migrate a site

Done when what the old site said and showed is in this app's notes: the
facts and proof in `public/`, the voice and look in `brand/`, the photos in
`static/images/`, the logo in `brand/logo/`, and every old page listed with
its URL. Nothing is built here. The `new-site` skill builds from these
notes, with the old site as its reference.

With a name and no link, find the website on their Google listing (the
`brand` skill's listing row) and say in one line who you found.

## What the scripts read

- `npm run brand-from-site -- <url>` (about a minute) reads the homepage
  and the pages its menu links to. It writes `public/business.md`,
  `public/proof.md` (their reviews and ratings, Google's too, and the logos
  of others), the logo, the photographs at web size, and their colours and
  fonts into `design/system.yaml`. It prints what it wrote and what it
  kept, the homepage's sections by heading, where the old page's text and
  screenshots are, and what to do next.
- The rest of the site: the command its "Later" line prints. It reads the
  pages the first run left into the same `raw/site/<host>/`, with every old
  URL in `_index/inventory.md`. A page-for-page move uses the full crawl
  below instead.

## What is yours

- **Services:** `public/services.md` from their services page, one
  `## <service>` each, with its price where they state one.
- **Photographs:** look at `raw/photos.png`, then describe each numbered
  photograph in its row of `brand/images.md`.
- **Proof,** word for word in `public/proof.md`: name the logos in
  `raw/logos.png` that are others' logos, and add what the script could not
  reach (the profiles in `business.md`'s `same_as`, anything the owner
  sent). The proof sections hide a rating or review under 4 stars. When one
  is hidden, tell the owner in one line.
- **The voice and the other notes** (team, FAQs, policies, audience) with
  the `brand` skill, from the page text in `raw/site/<host>/pages/`.
- **Legal text** word for word into `legal/`, and the old site's tracking
  IDs into `tracking` in `src/site.ts`, so analytics carry on.

`npm run check:facts` names a note that does not read.

## Keeping every URL

When the owner wants the site moved page for page, or the old site has
search traffic worth keeping, read `references/keep-every-url.md` before
handing on. It covers the full crawl, the URL map, the redirects and the
launch check.

## Hand on

Tell the owner in a line or two what came over and which facts the old site
never stated. Then build with the `new-site` skill.
