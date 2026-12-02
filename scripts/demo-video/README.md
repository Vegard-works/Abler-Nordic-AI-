# Demo video pipeline

Produces a ~50-90 second captions-led product demo video of Abler AI Hub using
only Playwright (browser automation + built-in video recording) and ffmpeg —
no GUI screen recorder, no video editor, no text-to-speech. See
`/home/user/reports/AI course design and demo videos.md` for the research
behind this approach.

## How it works

1. **`cursor-overlay.js`** — injected into every page via `addInitScript`.
   Playwright moves the real cursor instantly and invisibly, so this draws a
   fake animated cursor (eased movement + click ripple) that the recording
   script drives explicitly before each real click.
2. **`record.cjs`** — records each storyboard scene as its own `.webm` clip
   (own browser context per scene, so a bad take can be re-recorded alone).
   Requires the app running at `BASE_URL` (defaults to
   `http://localhost:3000`).
3. **`build.mjs`** — normalizes every clip to 1280x720/30fps/libx264 (fixing
   Playwright's hardcoded 1 Mbps VP8), concatenates them, burns in captions
   timed to each clip's actual recorded duration, and does a final encode.

## Usage

```bash
# 1. Have the app running (production build recommended for stable timing):
npm run build && npm run start

# 2. Record all scenes (or one at a time while iterating, e.g. `scene3_prompts`):
BASE_URL=http://localhost:3000 node scripts/demo-video/record.cjs

# 3. Build the final video:
node scripts/demo-video/build.mjs
# -> scripts/demo-video/output/abler-ai-hub-demo.mp4
```

Raw and normalized clips, captions, and the final video live under
`output/`, which is git-ignored (binary build artifacts, not source).

## Editing the storyboard

Scenes and captions are defined directly in `record.cjs` (the `SCENES`
object) and `build.mjs` (the `SCENES` caption list) — keep both in sync when
changing a scene. Each scene's selectors (e.g. `text=Don't do this`) must
match real, currently-rendered UI text; if the UI copy changes, update the
selector here too, or the scene will throw rather than silently stall.

## Known limitations / future improvements

- No click-timed `zoompan` zoom-in on specific UI elements yet (the research
  identified this as feasible — ffmpeg's `zoompan` filter with coordinates
  the recording script already knows — but wasn't built in this first pass).
  Would make specific badges/numbers easier to read on a small screen.
- No voiceover. This matches the industry's captions-first convention
  (see the research report), but `ffmpeg`'s bundled `flite` filter could
  generate experimental (dated-sounding) synthesized narration later if
  wanted — see the report for details.
- Scene timing is hand-tuned `waitForTimeout` calls, not frame-accurate.
