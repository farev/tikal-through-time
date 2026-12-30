# TIKAL
### A Journey Through Time

[Open the experience](https://farev.github.io/tikal-through-time/) · [Great Plaza in 750](https://farev.github.io/tikal-through-time/?year=750) · [Sunrise at Temple IV](https://farev.github.io/tikal-through-time/?year=2026&site=6&hour=6.9)

![Temple I across the Great Plaza in the Late Classic interpretation](docs/plaza.jpg)

Hold your position in the Great Plaza and drag the gold diamond back through time. The same geometry assembles, loses its plaster, disappears into forest and emerges during excavation. The opening descends from above the canopy and runs a short demonstration. Drag or tap to take control immediately.

This is an **interpretive WebGL2 prototype**. The core has the most detail. Geographic relationships, dates and heights are grounded in published sources, with substantial interpretation between them. The outer districts, people, animal movement, ornament, work sites, cross-section and building chronology are illustrative. This model has no archaeological or community endorsement. See [historical notes](docs/HISTORY.md) before using it for teaching.

## Explore

| Control | Action |
| --- | --- |
| Drag on the scene | Look around. Click a monument to read about it. |
| Bottom left location | Jump to a site. Choose Temple IV in 2026 for the eastern panorama. |
| Footprints / bird | Walk or fly with W A S D. Hold Shift to move faster. Q and E change altitude. Touch users have a movement pad and altitude buttons. |
| Orbit | Rotate around the selected monument. Scroll or use W and S to zoom. |
| Clapperboard | Start the 40-second historical tour. Click or press Escape to interrupt. For recording, open [tour mode](https://farev.github.io/tikal-through-time/?mode=film) and press H. |
| Timeline | Drag anywhere, choose a labeled date, or use previous/next. Space toggles play. The arrow sets direction. The speed button cycles through 0.25–8×. |
| Hold L or use the window icon | See 750 inside the circle and 2026 outside. Move the pointer while walking. |
| Split view | Choose two dates and drag the vertical divider. Both renders use the same camera. |
| Layers | Watch Temple I under construction, or move a section through the North Acropolis. |
| Sun / camera | Set the light independently of history. Adjust field of view and save an interface-free PNG. |
| Speaker / settings | Enable audio, mix the layers, change graphics and flight speed, or switch to Spanish. |
| H / Escape | Toggle the interface or exit the current tool. |

## Run and deploy

Use Node 22.12+ and npm. All runtime assets are local. No account, model service, server-side logic or API keys are needed by visitors.

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

The build writes a relative-path static site to `dist/`. Serve the entire directory over HTTP(S). For GitHub Pages, publish its contents and an empty `.nojekyll` to the root of a dedicated `gh-pages` branch, then select that branch and root in Settings → Pages. This repo uses a manual static release. Changes on main require a rebuild and a new Pages commit.

With Chrome installed and the dev server running, `npm run check:browser` exercises controls and records screenshots of ten periods from two viewpoints in the ignored captures directory. Set `TIKAL_URL` to a preview server URL ending in a slash to test a production build. The optional query parameters are year (negative for BC), site (index in src/map.ts), hour (4 to 21), and mode (film or walk).

## How the model works

- [Temporal model](src/time.ts) maps a continuous slider to historical dates, with extra resolution for construction and fieldwork. Seeded inputs make the historical state reversible. Birds, walking cycles, sound cues and wind run on a separate animation clock.
- [Architecture](src/architecture.ts) batches tapered masonry courses and individual elements by site. Temporal attributes drive shader deformation and material loss. A grid indexes collision volumes for walking. The ground height field and [layout](src/map.ts) use metres.
- [Vegetation](src/forest.ts) uses instanced trunks and cutout branches. [Materials](src/materials.ts) and [lighting](src/world.ts) combine texture maps, condition masks, directional shadows, cloud shading and drifting haze. [Rendering](src/render.ts) includes screen-space shading and synchronized comparisons.
- [Characters](src/life.ts) use instanced articulated parts and simple walking lanes. [Sound](src/sound.ts) mixes local ambient loops, location-based panning and procedural effects.
- [Camera and tour](src/navigation.ts) are independent of the [interface](src/main.ts). Low quality reduces resolution and disables shadows and screen-space occlusion.

## Scope and verification

The scene uses constructed meshes and original foliage sprites. It does not include photogrammetry, rigged character assets, a full pedestrian navigation mesh, surveyed room plans or a hydraulic simulation. Some walk routes, people and vegetation can intersect geometry. Fly mode allows unrestricted inspection. Rendering speed depends on the GPU, especially in comparison mode.

[Plan](docs/PLAN.md) · [Sources and licenses](docs/ATTRIBUTION.md) · [Prompt record](docs/PROMPTS.md) · [Verification](docs/QA.md)

## Record the tour

For a reproducible export with dates and an ambient mix, start the development server, then run the following commands in a second terminal. Chrome and FFmpeg with libx264 are required. Allow about 1 GB of scratch space. Capture writes 960 JPEG frames into captures/tour, replacing previous frames of the same names. The encoder refuses to overwrite an existing movie.

```sh
node scripts/showcase.mjs
sh scripts/encode.sh
```

The result is captures/tikal.mp4, 40 seconds at 1920 × 1080 and 24 fps. The capture script steps the application's animation clock and adds title and date typography. Every view comes from the live renderer.
