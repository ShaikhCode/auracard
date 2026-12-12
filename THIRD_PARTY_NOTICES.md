# Third-party components

The source uses the following npm dependencies, installed by the developer:
- Next.js — MIT — https://github.com/vercel/next.js
- React and React DOM — MIT — https://github.com/facebook/react
- MediaPipe Tasks Vision — Apache-2.0 — https://github.com/google-ai-edge/mediapipe

MediaPipe Selfie Segmenter model is fetched on demand from Google's official model URL: https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite . See the upstream model documentation and terms: https://developers.google.com/edge/mediapipe/solutions/vision/image_segmenter . The model is not bundled in this source ZIP. Consult the upstream model terms before redistribution.

The demo portrait and decorative elements are procedural Canvas/SVG artwork written for this project. No external fonts, stock images or music assets are bundled. Audio preview uses synthesized oscillators. The GIF encoder is adapted from the prior AuraCard project implementation.

Actual dependency licenses should be retained by npm and reviewed from the installed packages and generated lockfile. The old React runtime used solely in the isolated test harness is not included in the deliverable.
