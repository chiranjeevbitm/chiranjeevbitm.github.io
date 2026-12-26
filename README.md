# chiranjeevbitm.github.io

Published at https://chiranjeevbitm.github.io/

## What is here

`index.html` is **Night Shift**, an interactive 3D walkthrough of the plan for a
personal always-on agent built on Claude Code: research findings, three build
paths, architecture, skills and tools, hosting options, a phased build plan and
the first commands.

- `index.html` holds the page: markup, styles and script in one file
- `assets/vendor/three.min.js` is three.js r187, bundled into one file (MIT, see `three.LICENSE`)
- `assets/vendor/three-gltf.min.js` is the matching glTF loader, meshopt decoder and skeleton helper from the same release (MIT)
- `assets/fonts/` holds Fraunces, Hanken Grotesk and JetBrains Mono (SIL Open Font License), and for the two Arogya pages Martel, Hind, IBM Plex Mono and Caveat with their `arogya.css`
- `.nojekyll` tells GitHub Pages to serve the files as they are

## Other pages

| Page | Address | What it is |
|---|---|---|
| Arogya Rx website | https://chiranjeevbitm.github.io/arogya-rx/ | Bilingual landing page with the clickable clinic app (sample data) |
| Arogya Rx clinic demo | https://chiranjeevbitm.github.io/arogya-rx/demo/ | Interactive pitch demo: OPD queue, prescriptions, intake, letterhead, pricing |
| I.T. Memorial Hospital pitch | https://chiranjeevbitm.github.io/it-memorial-hospital/ | Animated proposal (three.js) with light, warm and dark themes: ABDM-compliant HMIS, patient data security, WhatsApp and Google growth, AI co-pilot, ROI calculator, pricing and healthcare portfolio |
| Recent travel plan | https://chiranjeevbitm.github.io/recent-travel-plan.html | The latest trip options, in Hindi and English: day plan, places, photos, videos, budget and packing list. Now: Darjeeling or Nepal from Muzaffarpur, 25 to 28 December 2026 |
| EV trips from Bengaluru | https://chiranjeevbitm.github.io/ev-trips/ | Thirty-seven road trips in a Tata Curvv EV 55, 122 to 718 km: a 3D drive along the real road (three.js), a live charging plan with backups, small stops and detours you can add, an hour-by-hour day, places, stays, Google Maps links and KML/GPX files. In English |
| SLM research | https://chiranjeevbitm.github.io/slm-research/ | Interview prep in two parts: NVIDIA's paper *Small Language Models are the Future of Agentic AI*, with every claim linked to its paragraph in the paper, and the RFP Automation system on Azure with its architecture diagrams |

## Recent travel plan (`/recent-travel-plan.html`)

This address always holds the latest travel plans. The dropdown at the top
switches between trips, and the link can open one directly:
`recent-travel-plan.html#darjeeling` or `#nepal`.

Each trip is one object in the script (`NEP`, `DAR`): copy `T`, route `R`,
stops `S`, warnings `W`, `days`, places `Z`, videos `YT`, checklist `C`, sources
`SRC`, budget `bill`, photos `IMG`. Hotels sit in `H`, one group per
town, with price, distance, rating, parking and links; a hotel chosen on the page
feeds the budget.
Hotel phones are in `ph`, with `pv` saying how well the number was matched (3
own site, 2 two places, 1 one place, 0 listings differ, 4 OYO call centre).
A hotel's `y` is `[YouTube id, still, kind, channel, unsure]`: the still is one of YouTube's
own (`hqdefault`, `hq1` to `hq3`), and kind is 1 visitor's video, 2 slideshow, 3 hotel's film.
A hotel with `bk` is the booked one: it comes first and is chosen by default.
`BOOK` holds the bookings and cab section at the top (`QUOTE` is the cab price used in the budget),
and `ASK` replaces the phone questions. The page is public, so keep booking numbers,
guest names and private phones out of it.
Places take `ph` and `r` too, and `E` holds the help numbers.
A trip can also offer route choices: `OP` lists them, `RT` gives the road for each, and
`days` and `bill` get the chosen letter. `TOY` holds the toy train section. Its seat
counts were read on 24 December 2026 and go stale.

To add a trip, make another object, list it
in `TRIPS`, and put its photos in a new folder under `assets/travel/`. The first
trip in `TRIPS` opens by default. To drop a trip, delete its line from `TRIPS`.

The Darjeeling page's "17 places" section reads `DAR.SPOT` in the page: the
places, both routes with their times, and the message for the cab operator. The
map uses three files in `assets/travel/darjeeling-2026/`: `map.webp` and
`map-wide.webp` (hill shading from the AWS Terrain Tiles) and `map.json` (roads,
points and one line per leg). Distances are shortest drivable or walkable paths
on OpenStreetMap roads, taken from Overture Maps release 2026-12-16, starting at
70 Gandhi Road. A new stop needs an entry in `pts` and its legs in `legs`.

Photos and video clips in `assets/travel/` come from Wikimedia Commons, resized.
Each author and licence is listed at the foot of the page.
Yatra One and Mukta in `assets/fonts/` are under the SIL Open Font License.

## EV trips (`/ev-trips/`)

Open one trip directly with `ev-trips/#hampi`, `#goa` and so on; add `?drive` before
the `#` to start driving at once. The travel page's dropdown lists the same trips.

- `index.html`, `style.css`, `app.js`: the page
- `world.js`: the 3D map and drive
- `car.js`, `cabin.js`: the Curvv EV, Accomplished X 55 in Virtual Sunrise, outside and inside, drawn from photographs of that variant
- `couple.js`, `people.js`, `people/`: the driver and co-passenger, what they do on the way, and the charging stop where the driver gets out and plugs in
- `build/people/`: scripts that made the two figures
- `camera.js`, `clouds.js`, `motion.js`: camera and film shots, clouds, moving details
- `planner.js`: battery model and choice of charging stops, good and cheap chargers first
- `build/prices.py`: price per kWh of each charging network, edit when prices change
- `day.js`: small stops you can add, the hour-by-hour day, nights on the way
- `data.js`, `terrain.png`, `maps/`, `photos.js`, `photos/`: generated, see below
- `build/README.md`: how to add a trip, correct a charger, and what was assumed

Rules built into the plan: use only 20 to 80% of the battery, and show at least
three backup chargers for every stop
(two near Gandikota when the range is low, and the page says so). In full screen the page works as a presentation:
space plays or pauses, `c` changes the camera, `v` plays it as a film, `f` toggles full screen.

A new trip also needs one line in `const EV` in `recent-travel-plan.html`.

The co-passenger and all body movements are made from the Microsoft Rocketbox avatars
(MIT, licence text in `people/LICENSE-rocketbox.md`). The driver's head is the site owner's own likeness
and is not free to reuse.

Road shapes are from Overture Maps (© OpenStreetMap contributors, ODbL),
chargers mostly from Open Charge Map (CC BY 4.0).

## SLM research (`/slm-research/`)

A single long page laid out as a route map, with small 3D scenes beside each
section.

**Part 1, the paper.** The claim, the seven arguments, the models cited, the
objections, the six-step method and the case studies, then my view: small
models can be the future if they are used well (a router, a checker and a
test set for each job), followed by the paper's latest version and the
research and industry moves around it.

**Claims linked to the paper.** Each claim taken from the paper has a small
(i). Pointing at the (i) shows the paragraph the claim comes from, with a thumbnail of
the page and the spot marked. Clicking (i) opens the paper in a window at
that page, with the paragraph outlined and the key phrase highlighted.

**Part 2, the project.** How an RFP goes from upload to five drafted
sections (steps on the left, a 3D scene per step on the right), a working
mock of the app, the agents, past bids filed by business unit, three Azure
architecture diagrams (end to end, high level, low level) that each fit on
one screen, the six-layer stack, evaluation, reliability and the guard and
tracing SDK. At the end, a deck of cards behind a "Learn with cards" button,
a glossary and practice questions.

**Themes and navigation.** A theme menu in the header switches between Claude (cream and terracotta with serif headings), Warm light and Dark; the 3D scenes follow the theme. Every section carries its agenda number (1.1 to 2.11), ends with previous and next links, and can be folded to its heading.

**3D.** Scenes render with filmic tone mapping, a studio environment for reflections, physical materials and soft shadows.

**Links open on the page.** Links to papers and websites open in a large
window over the page, with a close button and a "New tab" button. arXiv
abstract pages can't be shown inside other pages, so those open the paper's
PDF; links to the NVIDIA paper open the page's own PDF window.

Files:

- `slm-research/index.html`: the page (markup, styles and most of the script)
- `slm-research/paper-links.js` and `paper-links.css`: the claim links, hover card and PDF window
- `slm-research/paper/2506.02153v3.pdf`: the paper's latest version, arXiv 2506.02153v3 from 22 September 2026 (Belcak et al., NVIDIA Research and Georgia Tech), shared under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- `slm-research/vendor/pdfjs/`: pdf.js 4.10.38 (Apache-2.0, see its `LICENSE`), loaded only when the paper is first opened

Third-party material:

- three.js r128 loads from cdnjs (MIT)
- Azure services in the diagrams use Microsoft's [Azure architecture icons](https://learn.microsoft.com/azure/architecture/icons/) (V24), which Microsoft allows in architecture diagrams, training material and documentation; they are unmodified
- Client names are left out on purpose; sample data on the page is marked as made up

## Keeping the pages smooth

- **Fonts** come from this site, never from another server. Preload only those in the first screen.
- **First screen first.** What the visitor sees at the top is in the HTML or drawn before anything else;
  the 3D starts after the first paint. `arogya-rx/index.html` holds a copy of the sample prescription
  (`#heroPaper`), so change it there too when `parchi()` or the sample patient changes.
- **3D: prepare, then show.** Compile shaders with `compileAsync` before a thing appears, and keep
  `renderer.debug.checkShaderErrors` off. On the EV page `?debug` turns it on: use it after every shader change.
- **3D: one material, few objects.** In `ev-trips/`, `bake()` in `props.js` joins the parts that never move,
  trees become pictures far away, and building the land (`makeChunk` in `world.js`) is cut into slices of a few milliseconds.
  A new roadside object goes through `along()` so that it is hidden when far away.
- **Quality comes down only when needed.** Each 3D page measures its own speed and lowers the number of pixels
  on a slow device. On the EV page it also comes back up.
- **No layout questions in a loop.** Measure sizes once, keep them, and measure again on resize.

## Adding more pages

Give each new page its own folder so pages never overwrite each other:

```
/index.html                  the current front page
/<page-name>/index.html      served at https://chiranjeevbitm.github.io/<page-name>/
```

Commit to `master` and GitHub Pages publishes it within a minute or two.

## The old site

The portfolio and blog pages that used to live here were removed from `master`
on 14 November 2026. They are kept, unchanged, on the branch
`archive/old-portfolio-2026-11-14`. To bring them back:

```
git checkout archive/old-portfolio-2026-11-14 -- .
```
