# VectorSearch — case study

**Live:** [vectorsearch.furqankhan.dev](https://vectorsearch.furqankhan.dev) · **Source:** [github.com/fk219/vector-search](https://github.com/fk219/vector-search) · **CI:** [ci.yml](https://github.com/fk219/vector-search/actions/workflows/ci.yml)

![Architecture](architecture.svg)

| Proof | Where |
|---|---|
| Live lab | https://vectorsearch.furqankhan.dev |
| Demo access | No login; document changes gated behind the demo operator header |
| Tests | 12 algorithm/API tests + 3 Playwright flows; `npm test` |
| Scale benchmark | 200 / 1,000 / 5,000 synthetic 16D vectors — build time, query p50/p95, recall@10 (`api/scripts/benchmark-scale.js`) |
| CI | https://github.com/fk219/vector-search/actions/workflows/ci.yml |

## Problem

Vector search demos usually show one index and one benchmark line. The interesting part is the trade-off: HNSW is approximate, a KD-tree is exact for Euclidean distance, and brute force is the ground truth. VectorSearch runs all three on the same vectors, under the same metric, and measures recall against brute force — so the approximation is reported, not hidden. The retrieval side applies the same rule with a deterministic hash-256 embedding and an extractive RAG answer.

## Constraints

- No model downloads and no language-model calls; every number in the UI comes from the running API.
- One Express API owns the indexes and data; the React app only renders responses.
- The embedding must be deterministic and inspectable, even though it is weaker on paraphrase.
- Document changes are gated behind the operator header; the lab is read-mostly.
- The original C++ vector database is preserved in `engine/` for comparison.

## Architecture

- **Search engine:** a singleton rebuilt on boot and after document writes. It keeps HNSW and KD-tree instances per distance metric (cosine, Euclidean, Manhattan) plus brute force as ground truth, and one HNSW cosine index for the document library.
- **Lab:** twenty 16-dimensional demo vectors across CS, math, food, and sports, projected to 2D with PCA (power iteration) for the scatter plot.
- **Benchmark:** every demo vector is used as a query; latency and recall are measured against brute force at the selected `k`. A separate scale script builds 200 / 1,000 / 5,000 synthetic vectors and reports build time, query p50/p95, and recall@10 for all three structures.
- **Library:** twelve seeded passages with 256-dimensional hash-256 embeddings; adding or deleting a passage rebuilds the document index.
- **Ask:** the question is embedded, matched against the document index, and answered by ranking retrieved sentences against the question's tokens, citing the passages used.
- **Safety:** Zod validation, Helmet, separate rate limits for search (60/min), expensive work (20/min), document writes (15/min), and the general API (150/min), plus an operator gate on writes.

## Failure handling

1. **Invalid vector:** Zod rejects it with 400 before the engine sees it.
2. **Document write abuse:** the operator gate returns 401 without the demo header.
3. **Seed drift:** startup seeding is idempotent, and the engine rebuilds from the database, so the UI never shows a stale index.
4. **Rebuild cost:** the engine rebuilds on every document write — correct, but bounded by library size; documented.
5. **Database outage:** `/api/health` reports readiness.

## Tests and evidence

- **12 tests across 2 files**: the three algorithms (correctness/order), health/readiness/stats, demo field, search across all three algorithms, benchmark recall/latency, extractive answer, document gating and validation, invalid vector rejection.
- **3 Playwright flows**: lab, ask, library writes.
- `npm test` in `api/`; `npm run build` for the web lab.

## Trade-offs

- **In-process engine.** One instance holds the indexes; a second API instance would need a rebuild signal. Correct for the demo, documented as a limit.
- **Hash-256 embeddings.** Deterministic and inspectable, but lexical — the interface labels them `hash-256` and HNSW as approximate.
- **Full rebuild on write.** Simple and always consistent; an incremental update would be faster at scale.
- **C++ engine preserved in `engine/`.** Reference material, not a build target.

## What I would change next

- Add incremental HNSW insert/delete instead of a full rebuild.
- Add a second API instance test to prove index lifecycle across processes.
- Add an embeddings-provider interface with the lexical path as fallback.
- Publish the scale benchmark output into `docs/` alongside the parser numbers.

## Review path

Use the [90-second walkthrough](walkthrough.md) and the [security and performance pass](security-performance.md).
