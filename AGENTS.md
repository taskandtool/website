# This app: a website on Hono

A business website: dev on this machine while it is built, production on
Cloudflare (pre-rendered HTML plus a small Worker) once deployed. The
repository is the app: the site, its skills in `.claude/skills/`, and
`.taskandtool/setup.sh`; all of it is the owner's to change.

Which skill to read, by what the owner asks:

- "build me a site", "build me a homepage", "redesign my site", "copy this
  site", "I like this site", "an example site for a roofer", a link to
  their business: `new-site` (builds from their site, a site they like, or
  the design library)
- "change the look", "it looks generic", colours, fonts, a new logo: `design`
- a new page, "a landing page for this offer", the page plan, what a page should say, a page's code: `pages`
- words and headlines: `writing`; the tells of generated text: `tropes`
- facts about the business (hours, phone, a new service), a crawl, a
  document, photos or logos sent in chat (`uploads/`): `brand`
- a blog post: the website skill's `references/posts.md`, with `writing`
- "write me ads", "a set to test", "new creatives for this page", ad ideas
  or angles: `ads`; competitors, customers' words: `research`
- "a post", "a caption", "this week's posts", a carousel, a weekly post:
  `social-post`
- a generated picture: `images`
- "help us rank for …": the website skill's `references/seo.md` ("Ranking for a search")
- "bring my site over", "get my content from my site", "move my site here
  and keep every page": `migrate-site` (reads their site into the notes;
  `new-site` then builds)
- "is it ready to go live": the website skill's checklist before each
  deploy; going live on their domain and the site audit: its
  `references/launch.md`
- a form, an order, a booking page, payments, `/admin`, customers' notes,
  sending leads to a CRM or webhook, a report or chart: `forms`, `booking`, `payments`, `admin`, `customers`,
  `reports`, all on `data`. An order or a paid appointment is a form with
  steps; `payments` adds the Stripe key and webhook.
- a small edit (a typo, a line), running, code, deploying: `website`; what production is:
  the platform's `deploy` skill

Read the one that fits the ask rather than working from memory.

## Commands

The work is in these scripts; run them rather than doing the same by hand or
writing a checker of your own. Each prints what it did and what to read next.
The machine's one browser is tt-crawl's; install no other.

```bash
npm run brand-from-site -- <url>  # reads their site (a minute): their facts, logo, photos, colours, fonts
                                  # and proof into the notes and the record; prints what it wrote and what to read next
npm run list-parts                # what a page is built from: components, classes, facts, photos; read it, not the source
npm run check [-- /path]          # is anything wrong: builds, then checks every area and lists every finding at once
npm run check:<area>              # one area: copy (the words), design (the look), seo (search and readers),
                                  # facts (the notes, the proof), code (TypeScript, tests, build)
npm run apply-design              # design/system.yaml -> styles/theme.css, DESIGN.md, src/fonts.ts; after any design change
tt-crawl shoot /path ...          # the page at 1280 and 390 wide in uploads/<page>-<width>/ (a path is dev; --sitemap:
                                  # every page; a full address, production too); prints which image to read first
python3 .claude/skills/brand/web_photos.py <file>... --to static/images --width 3000   # photos at web size; prints their pixels
node scripts/forms.mjs list       # the project's forms and what came in; show, save, submissions, destinations: --help
npm run migrate                   # the forms, booking, payments and customers tables (dev and deploy run it)
npm run deploy                    # production, only when the owner asks (the website skill's checklist first)
```

Each one with options takes `--help`. While working, check what you
changed, naming its pages: words, `check:copy`; the look, `check:design`,
then the design skill's review gate; notes, `check:facts`; code, `check:code`.
Before committing or showing work: `npm run check` and `tt-crawl shoot` the
pages you changed; to show them in the chat, the work skill's
`create-deliverables` with each width's `page.jpg`. A small edit is fixed at
its source (the note, the brief or the page).

## Where things are

- `brand/` the brand as notes (`BRAND.md`), and `public/` the facts as notes
  with typed frontmatter (`FACTS.md`); the `brand` skill writes both. A fact
  is written in one note, once; `npm run content` compiles the notes for the pages.
- `design/system.yaml` the design system as one record; `npm run apply-design`
  compiles it. Never edit `styles/theme.css`, `DESIGN.md` or `src/fonts.ts`
  by hand. Read `DESIGN.md` before designing.
- `src/site.ts` the tagline, logo, nav and real domain (the name and
  contact details come from `public/business.md`);
  `src/pages/*.tsx` the pages, listed in `src/pages/index.ts`.
- `src/business.tsx` mounts the forms, `/book`, Stripe's webhook and the
  private `/admin` (Leads, and Appointments: Schedule, Services, Team), all on the
  project's database; without one, the forms and `/book` answer 404 and
  `/admin` says so. To change services, people, hours or time off for the
  owner, call the writes in `src/booking/hours.ts` (`createType`,
  `saveType`, `setHosts`, `createPerson`, `savePerson`, `addWindow`,
  `addTimeOff`) from a script; they return field errors.
  `src/{data,admin,forms,booking,payments,customers}` came from those
  skills and is this app's code to change.
- `site-map.md` the page plan; `raw/` a crawled site; `static/` files served
  as they are.
- `creatives/YYYY-MM-DD-<slug>/` one ad or social post per folder. An ad's
  facts come from the notes in `public/`. The owner's photos are in
  `brand/images.md` and `uploads/`.
  ```bash
  python3 .claude/skills/social-post/social_mockup.py <folder> […]  # what the feed shows; --send "<line>" makes each a deliverable for the owner
  ```
- A page's share image goes in `static/images/share/` and is named as the
  page's `image:` (`src/pages/*.tsx`).

## The loop

- The `web` service runs `npm run dev`, so an edit is in dev on refresh;
  if it is not running, re-run `bash ~/app/.taskandtool/setup.sh`.
- Commit at milestones, never a credential (.gitignore keeps the build
  out). Pushing is the owner's call.

## Rules

- Code the Worker reaches from `src/worker.ts` must run on Cloudflare (no
  Node built-ins, no filesystem, no per-request state); `src/server.ts`, a
  skill's command code and tests are machine only (`npm run check:code`). Files and
  heavy work happen at build time, on this machine.
- Style with Tailwind utilities on the markup, in the tokens: colours and
  fonts are in `design/system.yaml`, set from the brand notes, and a value
  the tokens lack is added there. No hex value or Tailwind default colour in
  markup, and no classes of the site's own in `styles/` (`check:design`).
- Real content only. No invented customers, quotes, numbers, awards, or
  prices; leave it out and add a `NEED:` line for the owner when the material does not exist yet.
  Made-up facts only when the owner asks for them (the `brand` skill's rules).
  `check:copy` fails on a number or quote the notes do not hold.
