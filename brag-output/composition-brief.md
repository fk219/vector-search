# Hyperframes Composition Brief: VectorSearch

## Objective
Create a short launch-style brag video for VectorSearch with voiceover and captions.

## Output
- Composition directory: `E:\FKodeLabs\Portfolio Projects\VectorSearch\brag-output\composition\`
- Rendered video: `E:\FKodeLabs\Portfolio Projects\VectorSearch\brag-output\brag.mp4`
- Format: landscape — 1920×1080
- Duration: ~20.4s (flex to VO; never past 25s)

## Source Material
- Project root: `E:\FKodeLabs\Portfolio Projects\VectorSearch`
- Primary files read: `README.md`, `docs/case-study.md`, `web/src/styles.css`
- Product name: VectorSearch
- Tagline / strongest claim: "The trade-off, on the record." — recall measured against brute force and published
- Key UI or visual moment to recreate: the three index cards and the recall bar
- Copy that must appear verbatim:
  - "ground truth"
  - "recall@10"
  - "The trade-off, on the record."

## Creative Direction
- Tone preset: polished
- Creative direction: a graph-paper lab — warm paper, hairline rules, blue/violet/coral structure
- Interpretation: benchmark honesty as the drama; every number real
- Angle: three indexes, one truth; approximation reported
- Hook: "Three indexes. One truth."
- Outro: "VectorSearch. The trade-off, on the record."
- Avoid: GPU-benchmark bragging, invented numbers, LLM claims

## Visual Identity
- Background: #f3f0e8; card #fbf9f4
- Text: #151515; muted #6e6a60
- Accent: #2d4bff (blue), #9b7bff (violet), #ff5a3c (coral), #b8d92e (lime)
- Fonts: Playfair Display (display), Inter (body), IBM Plex Mono (data)
- Visual references: index cards, benchmark bars, citation chips

## Storyboard
1. Hook — 3.0s — "Three indexes. One truth."
2. Three indexes — 5.0s — HNSW / KD-tree / brute force cards
3. The benchmark — 4.6s — recall@10 bar; p50/p95 rows
4. The ask — 4.8s — question; cited passage chips; extractive answer
5. Outro — 3.0s — "VectorSearch." / "The trade-off, on the record."

## Audio
- Audio role: quiet graph-paper lab bed
- Audio arc: clean → comparative → measured → resolved → fade
- Music: `assets/music/happy-beats-business-moves-vol-1-by-ende-dot-app.mp3`
- Music treatment: volume ~0.11, fade out last 1.5s
- Music cue guidance: detect via `npx hyperframes beats`; lock the recall completion and the first citation chip
- Audio-reactive treatment: none
- Audio-coupled moments:
  - Scene 1 — tick
  - Scene 2 — tick per card
  - Scene 3 — hit when the bar completes
  - Scene 4 — tick per chip
  - Scene 5 — low landing
- SFX selection guidance: soft ticks; one hit
- SFX analysis guidance: brag skill `assets/sfx/sfx-analysis.md`
- Audio files: music → `composition/assets/music/`; VO → `composition/assets/voiceover.wav`

## Voiceover
- Enabled. `af_heart` via `npx hyperframes tts`; script in brag-plan.md

## Captions
- Five drops bottom-left synced to VO (text in brag-plan.md § Captions)

## Hyperframes Instructions
Load `hyperframes`, `hyperframes-registry`, `hyperframes-cli`, `media-use`.

Requirements:
- Real UI recreation: index cards + benchmark rows + ask card
- Text readable; floors honored
- 15–25s; flex to VO
- Music/SFX layer; music ducks
- Beat locks: recall completion + first citation chip (±0.15s)
- No audio-reactive
- Fonts: Playfair Display / Inter / IBM Plex Mono (auto-resolved)
- `hyperframes check` before render — fix every error including contrast
- Local only
