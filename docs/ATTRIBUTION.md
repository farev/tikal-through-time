# Sources and attribution

All images in the running experience are rendered from 3D geometry, texture maps and shader effects. No reference photograph or archaeological plan is redistributed. The README image is a browser capture.

## Surface maps and clouds

The following [Poly Haven](https://polyhaven.com/license) assets are CC0. The maps were downloaded for local use and converted to WebP. The sky shader uses a tone-mapped luminance field from one cloud panorama at all dates. It supplies no buildings or landscape.

- [Medieval Wall 02](https://polyhaven.com/a/medieval_wall_02) → stone, stone-n. A visual texture proxy used for weathered stone and trunk detail.
- [Sparse Grass](https://polyhaven.com/a/sparse_grass) → grass, grass-n.
- [Plastered Wall 04](https://polyhaven.com/a/plastered_wall_04) → plaster, plaster-n.
- [Kloofendal 48d Partly Cloudy, Pure Sky](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky) by Greg Zaal and Jarod Guest → clouds.

## Terrain

[Mapzen terrain tiles on AWS Open Data](https://registry.opendata.aws/terrain-tiles/) and [data sources and attribution](https://github.com/tilezen/joerd/blob/master/docs/attribution.md). For Guatemala the underlying global elevation source is NASA SRTM. The included derived elevation grid uses Terrarium tiles 13/2056/3697 and 13/2056/3698. Decode red × 256 + green + blue / 256 − 32768, smooth with an 11-sample Gaussian kernel (sigma 2), sample every second pixel about 17.222° N, 89.623° W, subtract the local reference and retain an 89 × 89 grid. See the historical notes for vertical scaling.

## Original assets

The architecture, people, animals, framing, procedural effects and UI mark were authored for this project. Foliage maps can be regenerated with Python and Pillow using scripts/botany.py. The two ambient recordings were generated with OpenAI Sound for this project, gain-adjusted, faded at the boundaries and encoded as MP3. They are synthetic sound design. Footfalls, work, shutter and drum-like effects use Web Audio. The project contains no third-party music.

## Software

[Three.js](https://threejs.org/) uses MIT terms. [Lucide](https://lucide.dev/) uses ISC and MIT terms. [Cinzel](https://fontsource.org/fonts/cinzel) and [DM Sans](https://fontsource.org/fonts/dm-sans) are distributed by Fontsource under the SIL Open Font License. Copies of the package notices are included in public/licenses and the static build. Build and test tools are pinned through the npm lockfile.
