# Design decisions

| Date | Decision | Why |
| --- | --- | --- |
| 2026-11-25 | **Direction chosen: "drafting sheet"** (light = drafting paper, dark = blueprint) | Read-mode surface for engineers; differs clearly from the original rounded Azure-blue look and from Designed to Scale's cream isometric style. |
| 2026-11-25 | UI/UX Pro Max match "Knowledge Base/Documentation" + Swiss style + Developer Mono fonts accepted; e-learning/claymorphism match rejected | Claymorphism and vibrant e-learning colours don't fit a professional engineering audience. |
| 2026-11-25 | Brand colours set in `tokens.css` (cyanotype blue accent, redline danger, ochre warn) | The documentation palette (neutral grey + link blue) gave no identity. Both themes pass `ds-validate.py`. |
| 2026-11-25 | Fonts self-hosted, not linked | The site must work offline and when opened straight from disk. |
| 2026-11-25 | Removed the early placeholder "Practice" and "Cheatsheets" tabs and the click-to-toast "soon" links | They had no function at the time. Both were later built for real (phase 4). |
| 2026-11-25 | Dimmed diagram context fades shapes only; labels keep `--muted` | Detector flagged faded text at 1.7–3.8:1 (P1). Fixed; now ≥4.5:1. |
| 2026-11-25 | Strict Content Security Policy in `index.html` (`default-src 'none'`, scripts, styles, fonts and images from the site only) and `referrer: no-referrer` | Security audit. No inline styles or scripts remain, so nothing needs `unsafe-inline`; works from disk and when hosted. |
| 2026-11-25 | Removed the design-tool search output (`uupm.json`) and the generator briefs from the design docs; local paths removed from `manifest.json` | Security and privacy audit: generated working files and machine paths don't belong in the published project. |

## Waivers

| Finding | Level | Waiver |
| --- | --- | --- |
| `codex-grid-background` (Impeccable detector) on the lesson canvas, Playground graph and home cover figure | P3 | Kept on purpose: these are the drawing surfaces of a blueprint-themed course, the case the rule itself exempts ("reserve grid overlays for actual canvas, map, blueprint, or measurement surfaces"). No grid on reading surfaces. |
| `--border` on `--bg` below 3:1 (ds-validate advisory) | P3 | `--border` is only used for hairlines. Inputs, selects, buttons and the editor use `--rule-strong` (3.6:1 light, 5.0:1 dark). |
