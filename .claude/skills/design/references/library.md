# The design library

Fourteen design systems. Each is a complete look for one kind of business:
its colours, type, spacing and the way its sections are laid out.

A design system is where a site starts. Pick the one closest to the
business, then change what this business needs: its own colours, fonts,
photographs and sections.

Each design system has a name, and its files carry that name:

- `records/<name>.yaml` is the design system. Read it whole, then write the
  site's `design/system.yaml` from it (`authoring.md`).
- `library/<name>.webp` is a picture of the first screen of a homepage built
  from it.
- `library/<name>-page.webp` is a picture of a whole homepage built from it
  for a made-up business. Six have one. The page is cut into three columns:
  read down the left, then the middle, then the right. Look at it to see
  how a full homepage can be laid out, section after section.

| Name | For | The look | Whole homepage |
|---|---|---|---|
| `home-services` | Roofers, plumbers, electricians, HVAC, cleaners, any local service sold on trust to someone on a phone | Checked one-line claims, photographs of the work, a quote card beside the headline, every rating with its source's mark | yes |
| `outdoor-services` | Tree care, landscapers, pools, remodellers, roofers with a wide photograph or video of the work | The work at full width under a dark fade, white words, a quote card, graphite bands |  |
| `restaurant-evening` | Restaurants, wine bars, supper clubs | A deep claret room with white bands, a large display serif, food on round plates |  |
| `barber-after-dark` | Barbershops, grooming, tattoo studios, cocktail bars | The shop's own low-lit photograph under a midnight wash, a centred serif, one frosted booking bar, gold for the action |  |
| `wellness-studio` | Yoga, pilates, barre, spas, wellness studios with a photograph or video of a class | A class under a blush gradient with plum words, a white class card, a soft italic serif | yes |
| `gym-sports` | Gyms, boxing, martial arts, sports clubs | Ultramarine flooding whole bands, condensed italic headlines, huge numerals, an action photograph cut by a diagonal | yes |
| `wedding` | Wedding photographers, venues, planners, florists with one strong portrait photograph | One portrait like an album cover, the headline split above and below it in a large italic serif, sage and white bands |  |
| `venue-event` | Parks, venues, festivals, launches, communities with a wide video or photograph of the place | A full-screen landscape video with a short headline, a white signup band, dated events in big numerals |  |
| `heritage-luxury` | Jewellers, fine goods, galleries, heritage brands, a heritage restaurant | Ivory ground, a refined serif, hairline gold rules, everything centred | yes |
| `minimal-product` | Furniture, hardware, cosmetics, any product with large, sharp photographs | Monochrome, one typeface, vast white space, no rules or cards, the photograph does the work | yes |
| `industrial-b2b` | Manufacturers, industrial technology, B2B companies, public companies | A split head with the product on a pale blue stage, rounded photo tiles, one graphite band of big figures, one blue | yes |
| `developer-tool` | Developer tools, CLIs, APIs, infrastructure | Dark green-grey glass with lit panels, the product's own screen recording, mono for every number, amber for the action |  |
| `publication` | Magazines, newspapers, newsletters, any front page of dated stories | A nameplate over a dateline, the lead story under its photograph, columns split by thin rules, red kickers |  |
| `public-sector` | Cities, counties, school districts, libraries, utilities | A navy header, a wide photograph of the place, a white counter over it listing the top tasks, dated rows for news |  |

## Showing a few

When the owner wants to choose a direction, send the first-screen pictures
of the two or three design systems that fit:

```bash
python3 ~/tools/taskandtool.py create-deliverables --file - \
  --message "Starting points from the design library: tell me what you like in each" <<'EOF'
[{"path": ".claude/skills/design/references/library/home-services.webp", "title": "Home services: checked claims and proof for trust on a phone", "status": "info"},
 {"path": ".claude/skills/design/references/library/outdoor-services.webp", "title": "Outdoor services: the work at full width under a dark fade", "status": "info"}]
EOF
```

The photographs in these pictures are stock, from Pexels and its
photographers. A few in the whole homepages are generated.
