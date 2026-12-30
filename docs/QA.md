# Browser verification

Run npm test, npm run build and npm run check:browser. The last command expects a running Vite server or the TIKAL_URL environment variable.

- Unit tests exercise every integer year, interpolation round trips, state bounds, reverse traversal, selected periods, map orientation and the local datum.
- Chrome with WebGL2 on an Apple M3 Pro rendered scenes at 800 BC, 200 BC, AD 410, 731, 750, 920, 1470, 1890, 1963 and 2026. The sweep checks the date on screen from the Great Plaza and facing Temple II. Browser captures are written to captures/ for visual review.
- Desktop 1440 × 900 and touch-emulated 390 × 844 interactions include scrubbing to 750, playback, split view, lens, walking, orbit, section, building sequence, a western panorama, night, Spanish language, tour interruption and sound. The desktop test also requests a PNG download.
- Sampled 30-frame rates included 60 fps during the desktop and touch viewport runs and 44 fps during the last small-viewport reload. These are short samples, not sustained benchmarks. A physical phone, browser matrix, screen reader and prolonged thermal load remain untested.
- Visual review led to corrections to rotated UVs, step shading, tree placement, construction supports, forest density and camera framing. Some visible approximations remain, particularly the organic silhouettes, upper ornament, excavation surfaces and close-up figures. The simulation is not a survey record.

A repeatable date means the same historical composition. The ambient animation clock continues while a date is held, so two frames from that year can show different poses.

The initial GitHub Pages deployment was exercised in a fresh Chrome session at both viewport sizes. The public checks included playback, PNG download, language switching and comparisons. Review of the separate 24 fps export exposed a camera intersection with the canopy. The forest shot was redirected along the plaza clearing.
