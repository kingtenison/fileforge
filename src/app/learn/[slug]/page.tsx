import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { getLearnArticle, LEARN_ARTICLES } from '@/lib/learn';
import { getToolById, getToolSeo } from '@/lib/tools';
import { AUTHOR_NAME, AUTHOR_URL, SITE_URL, siteUrl } from '@/lib/site';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return LEARN_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getLearnArticle(slug);
  if (!article) return { title: 'Guide Not Found', robots: { index: false, follow: false } };

  const url = siteUrl(`/learn/${article.slug}`);
  return {
    title: { absolute: article.title },
    description: article.description,
    alternates: { canonical: `/learn/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.description,
      url,
      type: 'article',
      siteName: 'FileForge',
      images: [{ url: siteUrl('/og-image.png'), width: 1200, height: 630, alt: article.title }],
    },
    twitter: { card: 'summary_large_image', title: article.title, description: article.description },
  };
}

export default async function LearnArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getLearnArticle(slug);
  if (!article) notFound();

  const url = siteUrl(`/learn/${article.slug}`);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: article.title,
        description: article.description,
        url,
        datePublished: article.publishedAt,
        dateModified: article.modifiedAt,
        author: { '@id': `${SITE_URL}#author` },
        reviewedBy: { '@id': `${SITE_URL}#author` },
        citation: article.sources.map((source) => source.url),
        publisher: { '@type': 'Organization', '@id': `${SITE_URL}#organization` },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl() },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: siteUrl('/learn') },
          { '@type': 'ListItem', position: 3, name: article.title, item: url },
        ],
      },
    ],
  };

  const related = article.relatedTools
    .map((id) => getToolById(id))
    .filter((tool): tool is NonNullable<typeof tool> => Boolean(tool));

  return (
    <div className="min-h-screen bg-[#f8f6f3] grid-mesh-bg relative overflow-hidden">
      <JsonLd data={schema} />
      <header>
        <div className="px-4 sm:px-6 lg:px-10 py-4 flex items-center justify-between max-w-6xl mx-auto">
          <Link href="/" className="font-heading font-bold text-xl text-gradient-super tracking-tight">FileForge</Link>
          <nav className="flex items-center gap-5 text-sm" aria-label="Main navigation">
            <Link href="/" className="text-gray-500 hover:text-gray-800 transition-colors">All tools</Link>
            <Link href="/about" className="text-gray-500 hover:text-gray-800 transition-colors">About</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 md:px-6 py-8 md:py-12 relative">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-gray-400">
            <li><Link href="/" className="hover:text-gray-700">Home</Link></li>
            <li aria-hidden="true">&rsaquo;</li>
            <li className="text-gray-600 font-medium" aria-current="page">Guides</li>
          </ol>
        </nav>

        <article>
          <header className="mb-10">
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">{article.h1}</h1>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">{article.intro}</p>
            <p className="text-xs text-gray-400 mt-4">
              By <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="text-cyan-700 hover:underline">{AUTHOR_NAME}</a>
              {' · '}Published {article.publishedAt} · Updated {article.modifiedAt}
            </p>
          </header>

          <section className="mb-10 overflow-hidden rounded-xl border border-gray-200 bg-white">
            <table className="w-full text-left text-xs md:text-sm">
              <caption className="sr-only">{article.table.caption}</caption>
              <thead className="bg-gray-50 text-gray-600">
                <tr>{article.table.headers.map((h) => <th key={h} scope="col" className="px-4 py-3 font-heading font-semibold">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {article.table.rows.map((row) => (
                  <tr key={row[0]}>{row.map((cell, i) => <td key={i} className="px-4 py-3 text-gray-600">{cell}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </section>

          {article.sections.map((section) => (
            <section key={section.heading} className="mb-10">
              <h2 className="font-heading font-semibold text-xl md:text-2xl text-gray-900 mb-3">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-sm md:text-base text-gray-600 leading-relaxed mb-3">{paragraph}</p>
              ))}
              {section.bullets && (
                <ul className="list-disc list-inside space-y-2 text-sm text-gray-600 leading-relaxed bg-white rounded-xl border border-gray-200 p-5">
                  {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              )}
            </section>
          ))}

          <section className="mb-10" aria-labelledby="sources-heading">
            <h2 id="sources-heading" className="font-heading font-semibold text-xl md:text-2xl text-gray-900 mb-4">Sources</h2>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-600 bg-white rounded-xl border border-gray-200 p-5">
              {article.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-cyan-700 hover:underline">{source.title}</a>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-14" aria-labelledby="try-tools-heading">
            <h2 id="try-tools-heading" className="font-heading font-semibold text-xl md:text-2xl text-gray-900 mb-5">Try it yourself</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {related.map((tool) => (
                <Link key={tool.id} href={`/tools/${tool.id}`} className="rounded-xl bg-white border border-gray-200 p-4 hover:border-cyan-300 transition-colors shadow-sm">
                  <div className="font-heading font-semibold text-sm text-gray-900 mb-1">{tool.name}</div>
                  <div className="text-xs text-cyan-700">Convert {getToolSeo(tool).primaryKeyword} &rarr;</div>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>

      <footer className="border-t border-gray-200/60 mt-8">
        <div className="px-4 sm:px-6 lg:px-10 py-8 max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="font-heading font-bold text-base text-gradient-super">FileForge</Link>
          <nav className="flex items-center gap-5 text-xs text-gray-500" aria-label="Footer navigation">
            <Link href="/" className="hover:text-gray-800">All tools</Link>
            <Link href="/about" className="hover:text-gray-800">About</Link>
            <Link href="/privacy" className="hover:text-gray-800">Privacy</Link>
            <Link href="/learn" className="hover:text-gray-800">All guides</Link>
          </nav>
          <p className="text-xs text-gray-400">© {new Date().getFullYear()} FileForge</p>
        </div>
      </footer>
    </div>
  );
}
