# Keeping every URL

For a site moved page for page. Done when every old URL answers on the new
site, as a page or as a 301 straight to one, and `tt-crawl check` passes. A
301 keeps the old page's search ranking.

## 1. The inventory

Run the commands `tt-crawl playbook rebuild` prints, with `--styles
--screenshots` on its `tt-crawl pages` run. They read every page and
picture into `raw/site/<host>/`, and write `_index/inventory.md` (one row
per old URL), `_index/furniture.json` (the old nav and footer),
`_index/media.json` (the photographs) and `shots/`. Tell the owner the
pages found, the limit if the crawl hit it, and the forms and embeds.

## 2. The map: `site-map.md`

Write the owner's two answers under "Decisions": keep the URLs (yes, unless
the old structure is broken), and faithful rebuild or redesign. Then one
row per old URL: keep, merge, drop or new, its target, the page's job and
the notes it uses.

- An address that names its old technology (`/about.php`, `/menu.html`)
  moves to a clean one (`/about`), as a merge.
- Thin, duplicate, orphan and `noindex` pages are the ones to merge or
  drop. A page mattered when other pages' body text linked to it (the
  inventory's `body links` column).
- Dated posts go in `posts/` under their old paths
  (`.claude/skills/website/references/posts.md`).
- Each form on the old site gets a row: rebuilt (the `forms` skill) or
  dropped.
- A section that stays where it is (a store, a booking system) goes under
  "Out of scope" with its link.

Under "Architecture", list the new nav and footer from
`_index/furniture.json`. Show the owner the whole map in one message.

## 3. The redirects

Each merge and drop row, and each redirect the old site already had, is a
line in `src/redirects.ts`. `npm run check` fails a keep row with no page, a
merge or drop row with no redirect, a redirect that chains, and an old URL
that does not answer.

## 4. The pages

The `new-site` skill builds them from the map, with the old site as the
reference. In a faithful rebuild each page keeps the old page's words
(`raw/site/<host>/pages/`), the intent of its title and h1, and its
photographs at full size with their alt text (`_index/media.json`), and
its links point at the new map. Compare each page's shots with the old
page's in `raw/site/<host>/shots/`.

## 5. The launch check

`tt-crawl check <the new site's address>` requests every old URL on the
new site and prints each verdict and the missing ones. Run it against dev
before deploying and against their domain after the cutover
(`.claude/skills/website/references/launch.md`).
