# Why iPhone Looks So Good — Six Design Secrets

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/iphone-six-design-secrets/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive, runnable HTML/CSS/JavaScript recreation based on the uploaded 74.4-second video.

## Six secrets transcribed from the video

1. **Secret 01 — Frosted Glass: “The bar is glass.”**
   - Bottom navigation uses `30 px` background blur.
   - The caption says: “blur behind, labels stay clean.”
   - Demo toggles between a flat opaque bar and a translucent, blurred bar.

2. **Secret 02 — Concentric Corners: “Corners nest.”**
   - Off state: `36 = 36` — same radius, the corners bulge.
   - On state: `36 − 12 = 24` — outer minus padding.
   - Demo uses a 36px outer radius and a 24px inset card radius.

3. **Secret 03 — Optical Centre: “Centred by eye.”**
   - Off state: `0 px` — maths-centred, it leans left.
   - On state: `+11 px` — nudged onto its visual centre.
   - Demo shifts the play triangle 11px to the right.

4. **Secret 04 — Tight Big Type: “Big type, tight.”**
   - The video shows a lock screen with `9:41`.
   - On-state callout: `TRACKING -6 PX`.
   - Demo compares default spacing with −6px letter spacing.

5. **Secret 05 — Matched Icons: “Icons match text.”**
   - Off state: `1 px` — thin icons next to bold text.
   - On state: `2.4 px = TEXT 600` — stroke matches weight 600.
   - Demo toggles SVG icon stroke width.

6. **Secret 06 — The Island: “It grows, not pops.”**
   - Off state: separate box pops over the screen.
   - On state: “GROWS FROM THE PILL”; `1 shape stretches, then settles`.
   - Demo expands a compact timer pill into a wider live activity surface.

## Interactions
- Select any of the six secrets from the navigation.
- Toggle SECRET ON / SECRET OFF to compare the design treatment.
- Use Replay expansion in Secret 06 to replay the Dynamic Island transition.

## Run locally

No dependencies or build step:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Files
- `index.html` — six demo scenes and navigation
- `styles.css` — full visual system and responsive layouts
- `app.js` — secret navigation, toggles and island replay
- `README.md` — setup and source-derived notes

## Accuracy note
The video is a visual design explainer, not a full source-code listing. This project recreates the visible six principles, labels, measurements and sample UI as working HTML/CSS/JavaScript. It is not Apple's original source code or the video's creator's source repository. The exact code for iOS system UI is not shown in the video; the demos are web-based approximations of the visual principles.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
