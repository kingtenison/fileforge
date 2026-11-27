export interface BenchmarkResult {
  format: string;
  bytes: number;
  note: string;
}

/**
 * Measured 27 Nov 2026 in Chrome with scripts/benchmark-formats.mjs.
 * Synthetic 1200x800 gradient with deterministic noise — deliberately harsh on
 * compression. Real photographs usually favour WebP more than this sample.
 */
export const BENCHMARK = {
  date: '2026-11-27',
  dimensions: '1200 × 800',
  method: 'A 1200×800 gradient with deterministic pixel noise was generated in Chrome and encoded with Canvas toDataURL at the stated quality settings. Byte sizes are calculated from the data URL payload.',
  script: 'scripts/benchmark-formats.mjs',
  results: [
    { format: 'PNG', bytes: 1324818, note: 'Lossless; by far the largest for this photo-like sample.' },
    { format: 'JPG, quality 80%', bytes: 109086, note: 'Baseline for this benchmark.' },
    { format: 'WebP, lossy 80%', bytes: 123093, note: 'Larger than JPG here because heavy noise hurts WebP prediction.' },
    { format: 'JPG, quality 60%', bytes: 48225, note: 'Smallest output, with visible quality loss.' },
    { format: 'WebP, lossless', bytes: 171354, note: 'Smaller than PNG but much larger than lossy formats.' },
  ] satisfies BenchmarkResult[],
};

export function formatKb(bytes: number): string {
  return `${(bytes / 1024).toFixed(1)} KB`;
}
