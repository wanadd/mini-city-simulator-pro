# Release verification
2026-11-26 — Mac ARM64, Chrome via Playwright.
- Unit: 25/25 pass; build: pass; E2E: 10/10 pass (47.6s).
- Production JS: 776.39 kB, gzip 213.77 kB; CSS 17.63 kB, gzip 4.72 kB. Vite warns about large JS chunk.
- Desktop 1440x900 and mobile emulation 390x844: three 1-second samples each, 60/60/60 FPS; renderer.info.render.calls=10 in paused demo (cached shadows). Not equivalent to running simulation or worst-case scene, and not physical phone measurement.
- Actual day/night/mobile screenshots inspected; original v1/v2 desktop screenshots observed. Aesthetic preference is subjective. Previous version had 94 calls and 224.48 kB JS gzip in earlier separate measurement; different scene/workload and cached shadow policy, not controlled speed comparison.
- Two independent CLI QA/code review workers completed in 48.47s, baseline d5a5ebe working tree. Fixed their findings: modal feedback, consistent maximum hour, terrain plane, context restore shadow invalidation. Regression tests for modal and cell boundary passed. Actual forced WebGL context recovery and dense-city stress not yet tested. Not a repeated independent review of final commit.
- No changes to prior games. New source only; no secrets, external assets or paid APIs.
- UI database returned an irrelevant product category; used applicable layout principles and Three.js instancing references rather than adopting irrelevant rules.
