# EZ Garage value proposition video

A 56-second motion graphic on why EZ Garage exists: the purchasing challenges, the connected solution, ISN's support and the value. Built in HTML, CSS and SVG to match the website's visual identity, and written to work without sound.

- `index.html` – the player page (open it directly or embed it in an iframe). The animation is driven by one timeline, so it can be scrubbed.
- `ez-garage-value-proposition.mp4` – 1920x1080, 30 fps render with narration, for a `<video playsinline controls>` tag.
- `voiceover.mp3` – the narration track used by the player page.
- `ez-garage-logo.png` – the original logo file, unmodified.
- `fonts/` – Archivo and Inter (SIL Open Font License), so the film renders the same everywhere.
- `tools/render.mjs` – re-renders the MP4 after edits: `node tools/render.mjs "file://$PWD/index.html?render" out.mp4` (needs Playwright and ffmpeg).

## Storyboard

| Time | Chapter | On screen |
| --- | --- | --- |
| 0:00–0:08 | The challenge | "Purchasing shouldn't complicate your business." Locations tangled across six suppliers, phone and email orders, separate invoices. |
| 0:08–0:17 | The challenge | Five everyday problems for shop managers. "Your shops should focus on service. Not purchasing." |
| 0:17–0:25 | Why EZ Garage exists | The tangle resolves into one hub. "One connected purchasing solution." |
| 0:25–0:34 | How it works | Digital purchasing technology, product sourcing and distribution, customer support and program management. "A business solution, enabled by technology." |
| 0:34–0:43 | The support behind it | Understand, analyze, develop, implement, keep improving. |
| 0:43–0:50 | The value | Simplify, Connect, Control, Optimize. "Less time managing purchases. More time running your business." |
| 0:50–0:56 | Close | Original logo. "Purchasing Simplified. An ISN Solution." |

## Voiceover

The narration (`voiceover.mp3`, also muxed into the MP4) is a synthetic voice (Kokoro TTS, voice "am_michael"), with each line starting about 0.35 s into its scene. A recorded voice can replace it using the same script and timings.

- **0:00** Running a service business means buying from many suppliers, for many people, across many locations.
- **0:08** Ordering takes time, supplies run low, and spending is hard to see. Your shops should focus on service, not purchasing.
- **0:17** That's why ISN developed EZ Garage. One connected purchasing solution, without building and managing it yourself.
- **0:25** It combines purchasing technology with ISN's sourcing and distribution, and real people for customer support and program management.
- **0:34** We start by understanding how you buy today, then develop, implement and keep improving a program that fits.
- **0:43** Simplify. Connect. Control. Optimize. Less time managing purchases. More time running your business.
- **0:50** EZ Garage. Purchasing simplified. An ISN solution.

`tools/voiceover.py` generates the lines and `tools/mix.py` places them on the timeline, normalizes to -16 LUFS and muxes the MP4 (paths inside are from the build machine; adjust before reuse). `ez-garage-value-proposition-silent.mp4` has no audio track, for autoplaying placements.

The film is illustrative. It does not show actual platform screens or measured customer results.
