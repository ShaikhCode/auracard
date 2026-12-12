# AuraCard v2.0 — Release audit

## Verified results

- `npm test`: 7/7 dependency-free Node unit tests passed (configuration normalization, bounds, format dimensions, randomization, filenames, GIF structure).
- JSX parsed and transpiled with the installed TypeScript compiler (JavaScript/JSX syntax validation, not a TypeScript type-check).
- 36 Chromium browser checks passed on the actual component and rendering functions: all six worlds and unique render hashes, upload, color-key cutout, manual brush, compare, input changes, eight filters, three PNG sizes, GIF decoding (20 frames), video download, project export/reimport, model failure fallback, reveal playback, no horizontal overflow at 320/390/768/1024/1440px, no observed page runtime errors.
- Independent Pillow decoding validated PNG dimensions and GIF frame count. `ffprobe` confirmed a VP9 720×720 video stream and an approximately ten-second duration (see `docs/video-check.json`).
- Actual screenshots captured from the editor; a typography overlap found in square cinema artwork was corrected and browser tests rerun.
- ZIP integrity and ignored generated paths checked before delivery.

## Test environment and blockers

The container could not resolve `registry.npmjs.org` (`EAI_AGAIN`). The Next.js/React 19/MediaPipe dependencies could not be installed. A normal Next.js production build, dependency audit, actual MediaPipe model inference and live Vercel deployment were therefore **not performed**. The lockfile is not included; generate it with `npm install` and commit it.

The browser checks used system Chromium with the installed React 16 compatibility runtime, a fragment shim, the exact transpiled editor component, and the source modules concatenated into an inline HTML harness because normal browser navigation was blocked by policy. This confirms the tested UI and renderer behavior in that harness, not the deployed Next.js application. React 16 was only used for testing and is not shipped. Browser tests used a synthetic portrait, not a representative set of real photographs. Hardware mobile devices, Safari/Firefox, native fullscreen, real localStorage persistence on a hosted origin, and optional audio preview were not independently verified.

## Release gate for the repository owner

1. `npm install` and commit `package-lock.json`; run `npm audit` and assess any reported advisories.
2. `npm test` and `npm run build`; confirm `out/` exists, including WASM assets.
3. Test via `npm run dev` with real portraits and network access; verify AI cutout and the actual mask quality.
4. Deploy on Vercel; check HTTPS, all exports, mobile input, performance and model loading.
5. Verify supported video format on the user's target phone. If any gate fails, do not represent it as production-verified.

## Known limitations

- First-use AI download needs internet. Actual person segmentation is implemented but unverified here; manual mask and color-key paths are verified.
- Photo stylization is not generative anime conversion. Source image quality and composition affect output.
- Video is silent, real-time, and browser-encoder dependent. GIF uses an RGB332 palette and can show banding. No server-side transcoding.
- No fully offline reload, no cloud saving, no user account. Settings are stored locally where browser storage is allowed.
- Manual mask editing is pointer-based. Full accessibility and cross-browser audits remain outstanding.

Evidence: `docs/browser-checks.json`, `docs/video-check.json`, `docs/studio.png`, `docs/mobile.png`, `docs/worlds.png`.
