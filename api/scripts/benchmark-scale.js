import { performance } from 'node:perf_hooks';
import { HnswIndex } from '../src/algorithms/hnsw.js';
import { KDTree } from '../src/algorithms/kdtree.js';
import { bruteSearch } from '../src/algorithms/brute.js';

const SIZES = (process.env.BENCH_SIZES || '200,1000,5000,100000')
  .split(',')
  .map((value) => Number(value.trim()))
  .filter((value) => Number.isFinite(value) && value > 0);
const DIMS = 16;
const QUERIES = Math.max(10, Number(process.env.BENCH_QUERIES || 100));
const K = 10;
const METRIC = 'cosine';

const seededRandom = (seed = 42) => {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
};

function makeDataset(size, random) {
  const centers = Array.from({ length: 4 }, () => {
    const center = new Array(DIMS).fill(0);
    center[Math.floor(random() * DIMS)] = 0.9;
    center[Math.floor(random() * DIMS)] = 0.8;
    return center;
  });

  return Array.from({ length: size }, (_, index) => {
    const center = centers[index % centers.length];
    const vector = center.map((value) => value + (random() - 0.5) * 0.3);
    return { id: `v${index}`, vector };
  });
}

const percentile = (values, p) => {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1)];
};

const recallAtK = (actual, expected) => {
  let matches = 0;
  actual.forEach((ids, index) => {
    ids.forEach((id) => {
      if (expected[index].slice(0, K).includes(id)) matches += 1;
    });
  });
  return matches / (actual.length * K);
};

function runSize(size) {
  const random = seededRandom(42);
  const items = makeDataset(size, random);
  const queries = items.slice(0, QUERIES).map((item) => item.vector);

  const bruteStart = performance.now();
  const expected = queries.map((query) =>
    bruteSearch(items, query, K, METRIC).map((result) => result.id)
  );
  const bruteTotalMs = performance.now() - bruteStart;

  const hnsw = new HnswIndex({
    metric: METRIC,
    M: 8,
    efConstruction: 64,
    random: seededRandom(7)
  });
  const hnswBuildStart = performance.now();
  for (const item of items) hnsw.insert(item.id, item.vector);
  const hnswBuildMs = performance.now() - hnswBuildStart;

  const kdBuildStart = performance.now();
  const kdtree = new KDTree(items, METRIC);
  const kdBuildMs = performance.now() - kdBuildStart;

  const hnswTimes = [];
  const hnswResults = [];
  for (const query of queries) {
    const started = performance.now();
    hnswResults.push(hnsw.search(query, K, 96).map((result) => result.id));
    hnswTimes.push(performance.now() - started);
  }

  const kdTimes = [];
  const kdResults = [];
  for (const query of queries) {
    const started = performance.now();
    kdResults.push(kdtree.search(query, K).map((result) => result.id));
    kdTimes.push(performance.now() - started);
  }

  const bruteTimes = [];
  for (const query of queries) {
    const started = performance.now();
    bruteSearch(items, query, K, METRIC);
    bruteTimes.push(performance.now() - started);
  }

  return {
    size,
    hnswBuildMs: hnswBuildMs.toFixed(0),
    kdBuildMs: kdBuildMs.toFixed(0),
    bruteTotalMs: bruteTotalMs.toFixed(0),
    hnswP50: percentile(hnswTimes, 50).toFixed(3),
    hnswP95: percentile(hnswTimes, 95).toFixed(3),
    hnswRecall: recallAtK(hnswResults, expected),
    kdP50: percentile(kdTimes, 50).toFixed(3),
    kdP95: percentile(kdTimes, 95).toFixed(3),
    kdRecall: recallAtK(kdResults, expected),
    bruteP50: percentile(bruteTimes, 50).toFixed(3),
    bruteP95: percentile(bruteTimes, 95).toFixed(3)
  };
}

console.log('VectorSearch scale benchmark');
console.log(`${DIMS}D, ${K}-nearest, ${QUERIES} queries, ${METRIC}, M=8, efConstruction=64, efSearch=96`);
console.log('');
console.log('N      HNSW build  KD build  HNSW p50  HNSW p95  recall  KD p50  KD p95  recall  brute p50  brute p95');
for (const size of SIZES) {
  const row = runSize(size);
  console.log(
    [
      String(row.size).padEnd(6),
      `${row.hnswBuildMs} ms`.padEnd(11),
      `${row.kdBuildMs} ms`.padEnd(8),
      `${row.hnswP50} ms`.padEnd(9),
      `${row.hnswP95} ms`.padEnd(9),
      row.hnswRecall.toFixed(3).padEnd(7),
      `${row.kdP50} ms`.padEnd(7),
      `${row.kdP95} ms`.padEnd(7),
      row.kdRecall.toFixed(3).padEnd(7),
      `${row.bruteP50} ms`.padEnd(10),
      `${row.bruteP95} ms`
    ].join(' ')
  );
}
