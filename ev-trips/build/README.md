# How the EV trips page is built

The page itself needs no build step. These scripts only regenerate its data.

| File | What it does |
|---|---|
| `content.py` | **Edit this.** Every trip: text, places, stays, day plan, warnings |
| `chargers_extra.py` | **Edit this.** Chargers that Open Charge Map does not have yet |
| `build_data.py` | Writes `../data.js`, `../terrain.png` and `../maps/*.kml, *.gpx` |
| `make_photos.py` | Writes `../photos/*.webp` and `../photos.js` with credits |
| `look/` | The one-off scripts that painted the textures and grew the trees in `../look/` |
| `test_plan.mjs` | Checks every trip, both ways, at 400 and 360 km: never under 20%, never over 80%, at least three backups |
| `work/` | Saved inputs: road shapes, charger export, article positions, photo credits |
| `pipeline/` | The one-off scripts that made `work/` |

## Common jobs

Change text, a stay or a warning: edit `content.py`, then

    python3 build_data.py && node --experimental-default-type=module test_plan.mjs

Add or correct a charger after a trip: add a line to `chargers_extra.py` (name,
operator, town, kW, guns, position, page) and run the same two commands.

Add a trip:

1. In `pipeline/routes.py` add the trip to `T` as a list of points to pass
   through, and any new point to `P` (longitude, latitude).
2. Rebuild the road graph in an empty folder: `python3 fetch.py seg`, then
   `graph.py`, then `routes.py`. It downloads about 250 MB from Overture's public bucket.
   Copy the new `routes.json` to `work/`.
3. Add the trip to `content.py`. Each place needs a Wikipedia article title;
   run `pipeline/wiki.py` to fetch its position and picture name into `work/wiki.json`.
4. Run `build_data.py`, `make_photos.py` and `test_plan.mjs`.

Fresh charger data: clone `https://github.com/openchargemap/ocm-export`, run
`pipeline/ocm.py <clone>` and copy `ocm.json` to `work/`.

Python needs numpy, scipy, pillow, shapely and pyarrow.

Copy the remaining photos into the site: until a photo is in `../photos/`, the
page loads it from Wikimedia Commons. Save each file named in `work/files.json`
as `<EV_WORK>/photos/<name>.img` (one at a time: Wikimedia limits downloads), put
`files.json`, `wiki.json` and `pick.json` beside that folder and run
`EV_WORK=<folder> python3 make_photos.py`. A place without a photo gets a painted board.

## The 3D world

- `../world.js`: road, ground, towns, trees, traffic, bridges, cameras.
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
- Where the destination has few chargers, the plan fills the last stop to 80%.
- Not modelled: rain, headwind, full load, air conditioning in peak summer, speeds
  over 100 km/h. Lower the range slider for those.

## What to double-check on the ground

- Chargers are listings, not live status. Listing dates run from 2024 to December 2026.
- Left and right come from the charger's position beside the route line. On a
  divided highway a service road or U-turn can change which side you enter from.
- Thin stretches: Udumalpet to Munnar, Hubballi to Gokarna, Chitradurga to
  Hosapete, Krishnagiri to Tiruvannamalai, Madurai to Tirunelveli.
