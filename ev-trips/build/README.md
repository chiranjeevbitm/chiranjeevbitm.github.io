# How the EV trips page is built

The page itself needs no build step. These scripts only regenerate its data.

| File | What it does |
|---|---|
| `content.py` | **Edit this.** Every trip: text, places, stays, day plan, warnings |
| `finds.py` | **Edit this.** Small places and detours: `F` the places, `ON` which trip passes them, `OWN` eat, bring home, one small thing, half the time |
| `chargers_extra.py` | **Edit this.** Chargers that Open Charge Map does not have yet |
| `prices.py` | **Edit this.** Price per kWh of each network (`NET`) and prices you saw yourself (`OWN`) |
| `build_data.py` | Writes `../data.js`, `../terrain.png` and `../maps/*.kml, *.gpx` |
| `make_photos.py` | Writes `../photos/*.webp` and `../photos.js` with credits |
| `look/` | The one-off scripts that painted the textures and grew the trees in `../look/` |
| `test_plan.mjs` | Checks every trip, both ways, at 400 and 360 km: never under 20%, never over 80%, at least three backups (two on the way to Gandikota with 360 km range). Also with stops added, and that the day by the clock makes sense. `-q` prints problems only |
| `work/` | Saved inputs: road shapes, detour lengths, charger export, Zeon and Statiq station lists, article positions, photo credits |
| `pipeline/` | The one-off scripts that made `work/` |

## Common jobs

Correct a price: change the network in `NET`, or add part of the charger's name to `OWN`, in
`prices.py` and run the two commands below. Read all Statiq prices again: delete
`work/statiq_price.json` and run `python3 pipeline/statiq_price.py` (slow on purpose, about ten minutes).

Change text, a stay or a warning: edit `content.py`, then

    python3 build_data.py && node --experimental-default-type=module test_plan.mjs

Add or correct a charger after a trip: add a line to `chargers_extra.py` (name,
operator, town, kW, guns, position, page) and run the same two commands.

Add a small stop or detour: add it to `F` in `finds.py` (name, kind, position,
minutes, opening hours like `7-13,16-20`, closed weekdays with 0 for Sunday, why, what to do, tip)
and its id to `ON` for each trip that passes it. Kinds: food, craft, view, temple, history, nature, fun.
`build_data.py` works out the kilometre, the side and, until `pipeline/detours.py` has run,
an estimate of the extra driving. Real extra kilometres need the road graph:
`EV_WORK=<folder with graph.npz, routes.json, data.json> python3 pipeline/detours.py`,
then copy `detours.json` to `work/` and build again. `FIX` corrects single values.

Add a trip:

1. In `pipeline/routes.py` add the trip to `T` as a list of points to pass
   through, and any new point to `P` (longitude, latitude).
2. Rebuild the road graph in an empty folder: `python3 fetch.py seg`, then
   `graph.py`, then `routes.py`. It downloads about 250 MB from Overture's public bucket.
   Copy the new `routes.json` to `work/`.
3. Add the trip to `content.py`. Each place needs a Wikipedia article title;
   run `pipeline/wiki.py` to fetch its position and picture name into `work/wiki.json`.
4. Run `build_data.py`, `make_photos.py` and `test_plan.mjs`.

   Give it an entry in `ON` and `OWN` in `finds.py` and in `const EV` of `../../recent-travel-plan.html`.

Fresh charger data: `pipeline/statiq.py` reads Statiq's station pages (slowly, on purpose). clone `https://github.com/openchargemap/ocm-export`, run
`pipeline/ocm.py <clone>` and copy `ocm.json` to `work/`.

Python needs numpy, scipy, pillow, shapely and pyarrow.

Copy the remaining photos into the site: until a photo is in `../photos/`, the
page loads it from Wikimedia Commons. Save each file named in `work/files.json`
as `<EV_WORK>/photos/<name>.img` (one at a time: Wikimedia limits downloads), put
`files.json`, `wiki.json` and `pick.json` beside that folder and run
`EV_WORK=<folder> python3 make_photos.py`. A place without a photo gets a painted board.

## The 3D world

- `../world.js`: road, ground, towns, trees, traffic, bridges, and the frame loop that ties the rest together.
- `../camera.js`: the camera: behind, above, beside, and the film (seven shots that cut by themselves and skip any shot where a tree hides the car). It also flies between map and road.
- `../clouds.js`: real 3D clouds. They are drawn onto a sky picture strip by strip, a little each frame, so they stay cheap.
- `../motion.js`: the moving route line, clouds over the map, birds and the charging cable.
- `../look.js`: sky, light, haze, materials, final picture (shadows in corners, glow, tone).
- `../car.js`: the Curvv EV in Virtual Sunrise, shaped from photographs. `SUNRISE` is the paint colour.
- `../props.js`: chargers, lorries, buses, autos, houses, signs.
- `../ev-trips/?quality=high` or `?quality=low` fixes the quality. Otherwise phones and
  small computers get the lighter version, and a slow computer steps down by itself.
- Heights are drawn about four times steeper than real, and cars and houses about sixty times larger than the road scale.
- Trees are baked from ez-tree by Daniel Greenheck (MIT). The renderer is three.js (MIT).

## The battery model (`../planner.js`)

- 55 kWh. On the flat the car uses 55 kWh over the full-charge range you set.
- 6.2 kWh more for each 1,000 m climbed, 3.3 kWh back for each 1,000 m descended.
- Charging follows CarDekho's test: 10 to 80% in about 47 minutes on a fast unit.
- Stops are chosen for: arriving at 20% or more, several other chargers within
  15 km, being on the left side of the road, more than one gun, and high power.
- Good and cheap chargers come first, after those safety rules. Good: 50 kW or more, two guns or more,
  within 3 km of the road, not rated under 4 by five or more drivers. Cheap: up to ₹21 a kWh.
  In the choice of stops ₹4 saved counts as one minute (`worth` in `planner.js`). Backups: the nearest one
  is always in, the other three are the best mix of near, good and cheap; good and cheap are listed first.
- A charger's price is, in this order: `OWN`, its Statiq page, its Open Charge Map listing (if from 2026, or
  not cheaper than the network's usual price), the usual price in `NET`. ₹24 is assumed where none is known.
- Cost counts 5% more energy than reaches the battery.
- Where the destination has few chargers, the plan fills the last stop to 80%.
- Not modelled: rain, headwind, full load, air conditioning in peak summer, speeds
  over 100 km/h. Lower the range slider for those.

## Stops and the clock (`../day.js`)

- The extra kilometres of each chosen stop are added to the battery plan where you leave the road.
- Driving is 56 km/h on average, slower uphill; detours are at 40 km/h; each charge has 10 minutes to park and plug in.
- When the next stretch would pass the hour you stop driving, the plan sleeps in the last town in reach.
- Opening hours come from tourist pages and listings and do change.

## What to double-check on the ground

- Chargers are listings, not live status. Listing dates run from 2024 to December 2026.
- Left and right come from the charger's position beside the route line. On a
  divided highway a service road or U-turn can change which side you enter from.
- Thin stretches: Udumalpet to Munnar, Hubballi to Gokarna, Chitradurga to
  Hosapete, Krishnagiri to Tiruvannamalai, Madurai to Tirunelveli, Bagepalli to
  Gandikota (177 km without a confirmed fast charger), Hosapete to Badami.

### Film and video

"Play as a film" (or key `v`) hides the controls, cuts between shots and captions the places.
"Save a video" records what is on screen, captions included, as MP4 (WebM where the browser
cannot make MP4). The button stays hidden in browsers that cannot record.
With reduced motion on, the film keeps one calm camera and nothing flies.

When the picture runs slowly the page lowers the quality by itself in six steps: sharpness
first, then soft focus and corner shadows, grass, tree reach, glow.

## The thirteen trips added in December 2026

Hogenakkal, Yercaud, Kolli Hills, Sakleshpur, Kabini, BR Hills, Jog Falls, Dandeli, Thekkady, Valparai,
Vijayapura, Tharangambadi and Kudremukh. All of them keep the 20–80% rule there and back, with backups.
Two others were tried and left out, because the road had a gap between chargers that broke the rule:
Srisailam and Horsley Hills. Try them again when new chargers open.

A place without a photo has `""` in `work/pick.json`: no free picture that clearly shows it was found.
