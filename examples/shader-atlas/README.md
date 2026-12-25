# Shader Atlas (brief2motion 2.0.0)

An interactive showcase of all 12 clean-room WebGL2 shaders built into `kit/shader-bg.js` (~13 KB, zero external dependencies):

1. `aurora` — Aurora Bloom
2. `liquid-metal` — Liquid Metal
3. `fluted-glass` — Fluted Glass
4. `grain-mesh` — Grain Mesh
5. `halftone-wave` — Halftone Wave
6. `voronoi-caustics` — Voronoi Caustics
7. `dither-matrix` — Dither Matrix
8. `paper-canyon` — Paper Canyon
9. `nebula-smoke` — Nebula Smoke
10. `iso-swell` — Isometric Swell
11. `silk-warp` — Silk Warp
12. `phosphor-grid` — Phosphor Grid

Uses self-hosted SIL OFL typography (`Space Grotesk` + `Inter` + `IBM Plex Mono`) fetched locally via `scripts/fetch_font.mjs`. Every tile carries a real rendered WebP still from the shader engine so the atlas remains vivid even when WebGL is disabled.
