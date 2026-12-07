# VectorSearch — security and performance pass

Scope: the lab path from validation through search, benchmark, retrieval, and document writes.

## Operator surface and authorization

- No user accounts; reads are public by design.
- Document changes (add/delete) are gated behind the demo operator header; the test suite covers the 401 paths.
- The operator header is a shared demo value — acceptable for a public lab, not for multi-user data.

## Rate limits and input validation

- General API: 150 requests/minute per IP.
- Search: 60 requests/minute.
- Expensive work (benchmark): 20 requests/minute.
- Document writes: 15 requests/minute.
- Zod validates search vectors, document payloads, and question shape; invalid vectors are rejected with 400 before the engine sees them.
- Helmet enabled; CORS restricted.

## Data integrity and indexes

- Startup seeding is idempotent; the engine rebuilds from the database so the UI never serves a stale index.
- Demo vectors and documents are persisted in MongoDB; the document HNSW index is cosine over hash-256 embeddings.
- A full rebuild runs after every document write — always consistent, bounded by library size.

## Availability and operations

- `/api/health` and readiness report the database state.
- OpenAPI 3.1 contract, request ids, and structured request logs.

## Performance

Web build output:

| Bundle | Size | Gzip |
|---|---:|---:|
| Main app entry | 208.10 kB | 65.41 kB |
| CSS | 25.98 kB | 5.43 kB |

Benchmark evidence: the API measures build time, query p50/p95, and recall@10 for HNSW, the KD-tree, and brute force over 200 / 1,000 / 5,000 synthetic 16D vectors (`api/scripts/benchmark-scale.js`). Recall is measured against brute force at the selected `k`, so the approximation is reported rather than claimed.

## Cold start

The free-tier API sleeps; the first request after idle may take a moment. Warm the API before a live review. Seeding and the engine rebuild happen before Express starts, so a wake never serves a half-built index.

## Findings

- **No critical authorization or validation gap found** on the reviewed path; operator gating and payload validation are tested.
- The in-process engine means a second API instance would hold its own indexes; documented as a limit, with an instance-lifecycle test as the next step.
- Full rebuild on write is correct but O(n); incremental HNSW updates are the next performance step.

## Verification commands

```bash
npm test
npm run build
```

## Live LCP check

Measured on the live site at 1440x900, warm: LCP 1.85 s - inside the 2.5 s threshold.
