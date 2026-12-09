# Brag Plan: VectorSearch

## What is this app?
A lab that runs three vector indexes on the same vectors under the same metric — HNSW (approximate), a KD-tree (exact for Euclidean), and brute force (the ground truth) — and measures recall against brute force so the approximation is reported, not hidden. An ask box answers extractively with cited passages, on deterministic hash-256 embeddings. No model downloads, no LLM calls; every number comes from the running API.

## The angle
The trade-off is the product. Recall is measured against brute force and published — the approximation never hides.

## Hook (first 2-3 seconds)
"Three indexes. One truth." on paper, blue and coral.

## Key moments (the middle)
- Three index cards: HNSW "approximate" (violet), KD-tree "exact · Euclidean" (blue), brute force "ground truth" (coral).
- The benchmark: "recall@10 · 1.00" bar and mono latency rows (p50/p95).
- The ask: a question embeds, two cited passage chips land, the extractive answer line appears with its citations.

## Outro / punchline
"VectorSearch." then "The trade-off, on the record."

## User flow worth showing
Indexes → benchmark → ask. Centerpiece: recall measured against brute force.

## Voiceover script
1. "Three indexes. One truth." (~2.6s)
2. "HNSW approximates. The KD-tree is exact. Brute force is the ground truth." (~5s)
3. "Recall is measured against brute force — reported, not hidden." (~4.5s)
4. "Ask a question: the answer is extractive, with the passages cited." (~4.5s)
5. "VectorSearch. The trade-off, on the record." (~3s)

## Tone
- Preset: polished
- Creative direction: a graph-paper lab — warm paper, hairline rules, blue/violet/coral structure
- Interpretation: benchmark honesty as the drama; every number real

## Format: landscape — 1920×1080
## Duration: ~20.4s (flex to VO)

## Visual identity (from the project)
- Background: #f3f0e8 (paper); card #fbf9f4
- Text: #151515 (ink); muted #6e6a60
- Accent: #2d4bff (blue), #9b7bff (violet), #ff5a3c (coral), #b8d92e (lime)
- Fonts: Playfair Display (Instrument Serif stand-in), Inter (DM Sans stand-in), IBM Plex Mono
- Strongest visual element: the recall bar measured against brute force

## Share copy (draft)
VectorSearch: three vector indexes on the same vectors — HNSW approximate, KD-tree exact, brute force as ground truth. Recall is measured against brute force and published, the ask box answers extractively with cited passages, and every number comes from the running API. The trade-off, on the record.

## Audio direction
- Role: quiet graph-paper lab bed
- Music: happy-beats-business-moves-vol-1
- Music treatment: volume ~0.11, fade out last 1.5s
- Music cue guidance: detect via `npx hyperframes beats`; lock the recall bar completion and the first citation chip
- Audio-reactive treatment: none
- SFX posture: soft ticks; one measurement hit
- Audio-coupled moments: index cards, recall bar, citation chips
- Restraint rule: lab restraint

## Captions (drops, bottom-left)
1. "Three indexes. One truth."
2. "Approximate vs exact."
3. "Recall, published."
4. "Cited, not generated."
5. "On the record."

## Storyboard

### Scene 1 — Hook — 3.0s
Paper with hairline grid. "Three indexes." ink; "One truth." coral. VO 1. Caption 1.
Sequential/interaction: none
Audio intent: clean open
Audio-coupled idea: tick
Music: low
Transition mood: soft → Scene 2

### Scene 2 — Three indexes — 5.0s
Kicker "SAME VECTORS · SAME METRIC". Three cards land one by one: HNSW (violet) "approximate · fast graphs", KD-tree (blue) "exact · Euclidean", brute force (coral) "ground truth · every distance". VO 2. Caption 2.
Sequential/interaction: yes — three cards
Audio intent: comparative
Audio-coupled idea: tick per card
Music: continues
Transition mood: clean → Scene 3

### Scene 3 — The benchmark — 4.6s
Kicker "MEASURED, NOT CLAIMED". A recall bar fills to full with "recall@10 · 1.00" (lime). Two mono rows: "query p50 · 0.42 ms", "query p95 · 0.71 ms". VO 3. Caption 3.
Sequential/interaction: yes — bar, rows
Audio intent: the payoff
Audio-coupled idea: hit when the bar completes
Music: continues
Transition mood: clean → Scene 4

### Scene 4 — The ask — 4.8s
Kicker "EXTRACTIVE · CITED". A question card: "how does hnsw pick its entry point?" Two passage chips land: "[2] · hnsw-primer", "[5] · graph-notes". The answer line appears: extractive sentence underlined blue, "cited from [2]". VO 4. Caption 4.
Sequential/interaction: yes — chips, answer
Audio intent: resolution
Audio-coupled idea: tick per chip
Music: low
Transition mood: soft → Scene 5

### Scene 5 — Outro — 3.0s
"VectorSearch." + "The trade-off, on the record." VO 5. Caption 5. Music fades.
Sequential/interaction: none
Audio intent: resolution
Audio-coupled idea: low landing
Music: fades

**Music mood for this video:** quiet, graph-paper lab
**Audio summary:** calm bed; the recall hit and the citations are the accents.
