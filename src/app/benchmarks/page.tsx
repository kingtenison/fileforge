import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { BENCHMARK, formatKb } from '@/lib/benchmark';
import { AUTHOR_NAME, AUTHOR_URL, SITE_URL, siteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'FileForge Format Benchmark — Measured File Sizes' },
  description: 'Measured output sizes for PNG, JPG and WebP on a reproducible synthetic image, with method and script. Published by FileForge.',
  alternates: { canonical: '/benchmarks' },
};

const url = siteUrl('/benchmarks');

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Dataset',
      '@id': `${url}#dataset`,
      name: 'FileForge image format size benchmark',
      description: 'Encoded byte sizes for PNG, JPG and WebP on a deterministic synthetic image.',
      url,
      datePublished: BENCHMARK.date,
      dateModified: BENCHMARK.date,
      creator: { '@id': `${SITE_URL}#author` },
      license: `${SITE_URL}/about`,
      distribution: {
        '@type': 'DataDownload',
        encodingFormat: 'text/html',
        contentUrl: url,
      },
    },
    {
      '@type': 'Article',
      headline: 'FileForge format benchmark',
      datePublished: BENCHMARK.date,
      dateModified: BENCHMARK.date,
      author: { '@id': `${SITE_URL}#author` },
      publisher: { '@type': 'Organization', '@id': `${SITE_URL}#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl() },
        { '@type': 'ListItem', position: 2, name: 'Benchmark', item: url },
      ],
    },
  ],
};

export default function BenchmarkPage() {
  return (
    <div className="min-h-screen bg-[#f8f6f3] grid-mesh-bg relative overflow-hidden">
      <JsonLd data={schema} />
      <header>
        <div className="px-4 sm:px-6 lg:px-10 py-4 flex items-center justify-between max-w-6xl mx-auto">
          <Link href="/" className="font-heading font-bold text-xl text-gradient-super tracking-tight">FileForge</Link>
          <Link href="/learn" className="text-sm text-gray-500 hover:text-gray-800 transition-colors">Guides</Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-gray-400">
          <Link href="/" className="hover:text-gray-700">Home</Link> <span aria-hidden="true">›</span> Benchmark
        </nav>

        <article>
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">Measured image format sizes</h1>
          <p className="text-gray-600 leading-relaxed mb-2">
            We encoded the same synthetic image five ways and recorded the actual byte sizes. The point is not to declare a universal
            winner — it is to show that format advice depends on the image and the quality setting.
          </p>
          <p className="text-xs text-gray-400 mb-10">
            By <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="text-cyan-700 hover:underline">{AUTHOR_NAME}</a>
            {' · '}Measured {BENCHMARK.date}
          </p>

          <section className="mb-10 overflow-hidden rounded-xl border border-gray-200 bg-white">
            <table className="w-full text-left text-xs md:text-sm">
              <caption className="sr-only">Encoded file sizes on a {BENCHMARK.dimensions} synthetic image</caption>
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th scope="col" className="px-4 py-3 font-heading font-semibold">Encoding</th>
                  <th scope="col" className="px-4 py-3 font-heading font-semibold">Size</th>
                  <th scope="col" className="px-4 py-3 font-heading font-semibold">Observation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {BENCHMARK.results.map((row) => (
                  <tr key={row.format}>
                    <th scope="row" className="px-4 py-3 font-medium text-gray-800">{row.format}</th>
                    <td className="px-4 py-3 text-cyan-700 font-heading font-semibold">{formatKb(row.bytes)}</td>
                    <td className="px-4 py-3 text-gray-600">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="mb-10">
            <h2 className="font-heading font-semibold text-xl text-gray-900 mb-3">Method</h2>
            <p className="text-gray-600 leading-relaxed">{BENCHMARK.method}</p>
            <p className="text-gray-600 leading-relaxed mt-3">
              Image: {BENCHMARK.dimensions}. The reproducible script is <code className="bg-white border border-gray-200 rounded px-1">{BENCHMARK.script}</code>.
              This is a lab measurement on one synthetic sample, not a claim about every photograph.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-heading font-semibold text-xl text-gray-900 mb-3">What this means</h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              PNG is the worst choice for photo-like content. Dropping JPG quality from 80% to 60% cut the file to less than half,
              with a visible quality cost. WebP was <strong>not</strong> smaller than JPG on this noise-heavy sample — a useful reminder
              that "WebP is always smaller" is wrong. On clean photographs it often wins; test your own file.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/tools/image-compress" className="px-4 py-2 rounded-lg bg-white border border-gray-200 text-sm text-cyan-700 hover:border-cyan-300">Compress an image</Link>
              <Link href="/tools/jpg-to-webp" className="px-4 py-2 rounded-lg bg-white border border-gray-200 text-sm text-cyan-700 hover:border-cyan-300">JPG to WebP</Link>
              <Link href="/learn/webp-vs-jpg" className="px-4 py-2 rounded-lg bg-white border border-gray-200 text-sm text-cyan-700 hover:border-cyan-300">WebP vs JPG guide</Link>
            </div>
          </section>
        </article>
      </main>

      <footer className="border-t border-gray-200/60 mt-8">
        <div className="px-4 sm:px-6 lg:px-10 py-8 max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="font-heading font-bold text-base text-gradient-super">FileForge</Link>
          <nav className="flex items-center gap-5 text-xs text-gray-500" aria-label="Footer navigation">
            <Link href="/learn" className="hover:text-gray-800">Guides</Link>
            <Link href="/about" className="hover:text-gray-800">About</Link>
            <Link href="/privacy" className="hover:text-gray-800">Privacy</Link>
          </nav>
          <p className="text-xs text-gray-400">© {new Date().getFullYear()} FileForge</p>
        </div>
      </footer>
    </div>
  );
}
