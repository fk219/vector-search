# VectorSearch — 90-second walkthrough

**Demo access:** no login. Document changes require the demo operator header, which the UI sends.

Open [vectorsearch.furqankhan.dev](https://vectorsearch.furqankhan.dev) beforehand so the free-tier API is awake.

| Time | What to show | What to say |
|---|---|---|
| 0:00–0:10 | Lab / vector field | “Twenty 16-dimensional vectors projected to 2D with PCA. The scatter is real data, not decoration.” |
| 0:10–0:25 | Run a query through all three indexes | “HNSW is approximate, the KD-tree is exact for Euclidean, brute force is ground truth. All three answer under the same metric.” |
| 0:25–0:40 | Benchmark tab | “Every demo vector is used as a query, and recall is measured against brute force at the chosen k — so HNSW's approximation is reported, not hidden.” |
| 0:40–0:55 | Library → add a passage | “Documents are embedded with deterministic hash-256 vectors — 256 dimensions, tokens plus bigrams. Adding one rebuilds the document HNSW index.” |
| 0:55–1:10 | Ask | “The question is embedded, retrieved, and answered by ranking the retrieved sentences against the question's tokens — extractive, with citations to the passages used. No language model is called.” |
| 1:10–1:23 | Method page | “Every metric and API contract is documented. The interface labels the embedding as hash-256 and HNSW as approximate — honest labelling is part of the design.” |
| 1:23–1:30 | Close | “The product is the comparison itself: three structures, three metrics, measured recall, and a documented trade-off.” |

## If asked for the hardest part

Retrieval honesty. A deterministic hash embedding is weak on paraphrase, so the app leans into it: the embedding is labelled, retrieval is inspectable, and the answer cites the passages it actually used. The scale benchmark reports recall@10 against brute force so the approximation is measurable.
