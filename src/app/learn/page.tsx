import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { LEARN_ARTICLES } from '@/lib/learn';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'FileForge Guides — File Format Help & Comparisons' },
  description: 'Short, practical guides on choosing image formats, keeping transparency and reducing PDF file size. Written by the FileForge team.',
  alternates: { canonical: '/learn' },
};

export default function LearnIndexPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${siteUrl('/learn')}#page`,
        name: 'FileForge Guides',
        description: 'Format-choice and file-size guides written by the FileForge team.',
        url: siteUrl('/learn'),
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: LEARN_ARTICLES.length,
          itemListElement: LEARN_ARTICLES.map((article, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: article.title,
            url: siteUrl(`/learn/${article.slug}`),
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl() },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: siteUrl('/learn') },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#f8f6f3] grid-mesh-bg relative overflow-hidden">
      <JsonLd data={schema} />
      <header>
        <div className="px-4 sm:px-6 lg:px-10 py-4 flex items-center justify-between max-w-6xl mx-auto">
          <Link href="/" className="font-heading font-bold text-xl text-gradient-super tracking-tight">FileForge</Link>
          <Link href="/" className="text-sm text-gray-500 hover:text-gray-800 transition-colors">All tools</Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">FileForge Guides</h1>
        <p className="text-gray-600 leading-relaxed mb-10">
          Practical answers to the format questions people ask before converting a file. Each guide links to the tools that do the work in your browser.
        </p>

        <div className="space-y-4">
          {LEARN_ARTICLES.map((article) => (
            <Link key={article.slug} href={`/learn/${article.slug}`} className="block rounded-xl bg-white border border-gray-200 p-6 hover:border-cyan-300 transition-colors shadow-sm">
              <h2 className="font-heading font-semibold text-lg text-gray-900 mb-2">{article.title}</h2>
              <p className="text-sm text-gray-500 leading-relaxed">{article.description}</p>
              <span className="text-xs text-cyan-700 font-medium mt-3 inline-block">Read guide &rarr;</span>
            </Link>
          ))}
        </div>
      </main>

      <footer className="border-t border-gray-200/60 mt-8">
        <div className="px-4 sm:px-6 lg:px-10 py-8 max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="font-heading font-bold text-base text-gradient-super">FileForge</Link>
          <nav className="flex items-center gap-5 text-xs text-gray-500" aria-label="Footer navigation">
            <Link href="/about" className="hover:text-gray-800">About</Link>
            <Link href="/privacy" className="hover:text-gray-800">Privacy</Link>
          </nav>
          <p className="text-xs text-gray-400">© {new Date().getFullYear()} FileForge</p>
        </div>
      </footer>
    </div>
  );
}
