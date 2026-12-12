# AuraCard v2 — Iterative development plan

## Product outcome
Make a distinctive, low-friction character creation studio instead of recoloring the same image-card template. Preserve user identity with local photo processing and make the output valuable to share.

| Iteration | Deliverable | Status |
| --- | --- | --- |
| 1 — discovery | Inspect v1 source, identify shared composition / plain color-key limitations, define v2 scope | Completed |
| 2 — architecture | Next.js static App Router, modular render / photo / export engines, no backend | Source implemented; production build pending |
| 3 — design | Six separate visual compositions, custom dark studio shell, mobile layout | Implemented and browser-harness checked |
| 4 — image pipeline | Local image processing, optional MediaPipe cutout, color-key and brush refinement | Manual and pixel paths checked; real AI inference pending |
| 5 — motion / export | Live effects, timed reveal, PNG/GIF/video, editable file | Browser-harness checks passed |
| 6 — QA | Unit checks, browser regression checks, export inspection, layout review, typography fix and rerun | Passed within documented test environment |
| 7 — release | Clean ZIP, gitignore, README, CI configuration and Vercel guide | Source package delivered; hosted smoke test pending |

## Acceptance criteria
- The six worlds visibly differ by composition, not just palette.
- Users can make and export a poster without an AI model, account or paid service.
- AI failures do not block the manual editor.
- Image and animation exports contain the actual artwork and are decodable.
- Customization, mask editing, and save/restore remain functional on small screens.
- A normal Next.js production build and live Vercel deployment must pass before public release.

## Deliberate scope decisions
No generative anime conversion, shared cloud profiles, multi-character layouts or custom audio/video mixing in v2.0. These add expensive models, extra storage or editing complexity. Use Canvas 2D rather than Three.js/GSAP: six art-directed compositions and motion can be implemented directly. Use custom CSS and modern JavaScript rather than adding unused Tailwind or TypeScript infrastructure. A single assistant performed implementation and QA in iterative passes; no independent multi-model engineering team or agent swarm was available.
