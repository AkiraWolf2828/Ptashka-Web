# The live palace and Imperial Garden

The normal corridor now renders the approved Imperial Garden in place, at the
existing four entrances and pond crossing. The landing on the palace map starts
on its southern path. Its 3,690 placements (including 243 named specimens),
18 paths, nine clearings, native access and story progress are separate from
the rendering schedule. The old garden preview remains only as an archival URL.

The world retains a small placement and collision index. It mounts visible-radius
mesh batches and a warm collar, scheduling farther batches in small per-frame
tasks and releasing those outside their hysteresis radius. Doors still simulate
and collide independently of whether their mesh is mounted. A far jump primes
the receiving district; saves keep their current point unless a new trunk or
rock occupies it. Garden art, paths and pond figures are fetched/created on
approach, not when starting at the south palace gate. Illustrated branch cards
are grouped by atlas, shader and depth layer, with independent UVs and colors.
The garden can temporarily lower rendering resolution under load, then restore
it as frames recover; it does not omit plant placements.

Build the current live walk from the repository root:

```sh
python3 tools/build-palace-stream.py
esbuild corridor/walk-stream.mjs --bundle --splitting --format=esm --minify \
  --legal-comments=inline --entry-names=walk-stream-v1 --chunk-names='chunk-[hash]' \
  --outdir=corridor/stream
node tools/check-sector-stream.mjs
```
