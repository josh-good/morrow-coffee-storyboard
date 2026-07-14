# One Prompt to Motion — CurveLab Storyboard

An eight-scene social storyboard showing a one-shot AI design workflow: prompt the visual system, reveal the fictional Morrow Coffee campaign, bring it into CurveLab, and animate it. Every scene is its own page, composed at a locked 16:9 ratio and targeting a 1920 × 1080 canvas.

## Live storyboard

[morrow-coffee-storyboard.vercel.app](https://morrow-coffee-storyboard.vercel.app/)

## Run locally

```bash
npm install
npm run dev
```

Open the storyboard at `http://localhost:3000/`, or use the individual scene URLs:

- `http://localhost:3000/scene-01`
- `http://localhost:3000/scene-02`
- `http://localhost:3000/scene-03`
- `http://localhost:3000/scene-04`
- `http://localhost:3000/scene-05`
- `http://localhost:3000/scene-06`
- `http://localhost:3000/scene-07`
- `http://localhost:3000/scene-08`

The viewer controls, keyboard arrows, and phone swipe gestures cycle through the sequence without changing the underlying 1920 × 1080 artwork.

## Key files

- `app/SceneCanvas.tsx` — scene markup, viewer controls, and interactions
- `app/globals.css` — full visual system and responsive styles
- `public/curvelab-mark.svg` — CurveLab brand mark
- `public/morrow-logo.svg` — editable vector wordmark
- `public/images/morrow-hero-curvelab.png` — branded hero photography in the native CurveLab palette
- `public/images/morrow-detail-curvelab.png` — supporting coffee photography in the same palette

Visual elements use simple class names and isolated layers to make CurveLab animation targeting straightforward. Frames scale proportionally for browser preview without changing the underlying 1920 × 1080 composition. Scene 7 includes a deliberate placeholder for a CurveLab screen recording.
