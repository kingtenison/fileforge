import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { CATEGORIES, getToolSeo, getToolsByCategory, type CategoryInfo } from '@/lib/tools';
import { CONTENT_UPDATED_AT, siteUrl } from '@/lib/site';

export function generateCategoryMetadata(category: CategoryInfo): Metadata {
  const url = `/tools/${category.slug}`;
  return {
    title: { absolute: category.title },
    description: category.description,
    keywords: [`${category.slug} converter`, `free online ${category.slug} tools`, category.name.toLowerCase()],
    alternates: { canonical: url },
    openGraph: {
      title: category.title,
      description: category.description,
      url: siteUrl(url),
      type: 'website',
      siteName: 'FileForge',
      images: [{ url: siteUrl('/og-image.png'), width: 1200, height: 630, alt: category.name }],
    },
    twitter: { card: 'summary_large_image', title: category.title, description: category.description },
  };
}

export default function CategoryPage({ category }: { category: CategoryInfo }) {
  const tools = getToolsByCategory(category.slug);
  const url = siteUrl(`/tools/${category.slug}`);
  const label = category.name;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#page`,
        name: category.title,
        description: category.description,
        url,
        dateModified: CONTENT_UPDATED_AT,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: tools.length,
          itemListElement: tools.map((tool, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: tool.name,
            url: siteUrl(`/tools/${tool.id}`),
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl() },
          { '@type': 'ListItem', position: 2, name: 'Tools', item: siteUrl('/') },
          { '@type': 'ListItem', position: 3, name: label, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: category.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#f8f6f3] grid-mesh-bg relative overflow-hidden">
      <JsonLd data={schema} />
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="ambient-orb ambient-orb-1 top-[-5%] left-[-5%]" />
        <div className="ambient-orb ambient-orb-2 top-[40%] right-[-8%]" />
      </div>

      <header>
        <div className="px-4 sm:px-6 lg:px-10 py-4 flex items-center justify-between max-w-6xl mx-auto">
          <Link href="/" className="font-heading font-bold text-xl text-gradient-super tracking-tight">FileForge</Link>
          <nav className="flex items-center gap-5 text-sm" aria-label="Main navigation">
            <Link href="/" className="text-gray-500 hover:text-gray-800 transition-colors">All tools</Link>
            <Link href="/about" className="text-gray-500 hover:text-gray-800 transition-colors">About</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-12 relative">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-gray-400">
            <li><Link href="/" className="hover:text-gray-700">Home</Link></li>
            <li aria-hidden="true">&rsaquo;</li>
            <li className="text-gray-600 font-medium" aria-current="page">{label}</li>
          </ol>
        </nav>

        <article>
          <header className="mb-10">
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">{category.title}</h1>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base max-w-3xl">{category.intro}</p>
          </header>

          <section aria-labelledby="all-tools-heading">
            <h2 id="all-tools-heading" className="font-heading font-semibold text-xl md:text-2xl text-gray-900 mb-5">
              All {tools.length} {label.toLowerCase()}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tools.map((tool) => (
                <Link
                  key={tool.id}
                  href={`/tools/${tool.id}`}
                  className="rounded-xl bg-white border border-gray-200 p-5 hover:border-cyan-300 transition-colors shadow-sm"
                >
                  <div className="font-heading font-semibold text-sm text-gray-900 mb-2">{tool.name}</div>
                  <p className="text-xs text-gray-500 leading-relaxed mb-3">{getToolSeo(tool).description}</p>
                  <div className="text-xs text-cyan-700 font-medium">Convert {getToolSeo(tool).primaryKeyword} &rarr;</div>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-14" aria-labelledby="choose-heading">
            <h2 id="choose-heading" className="font-heading font-semibold text-xl md:text-2xl text-gray-900 mb-4">
              How to choose the right tool
            </h2>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-600 leading-relaxed bg-white rounded-xl border border-gray-200 p-5">
              {category.choose.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>

          <section className="mt-14" aria-labelledby="cat-faq-heading">
            <h2 id="cat-faq-heading" className="font-heading font-semibold text-xl md:text-2xl text-gray-900 mb-5">
              {label} — frequently asked questions
            </h2>
            <div className="space-y-3">
              {category.faqs.map((faq) => (
                <details key={faq.question} className="group rounded-xl bg-white border border-gray-200 p-5 shadow-sm">
                  <summary className="font-heading font-semibold text-sm text-gray-800 cursor-pointer list-none flex items-center justify-between gap-4">
                    {faq.question}
                    <span className="text-gray-400 group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                  </summary>
                  <p className="text-sm text-gray-500 leading-relaxed mt-3">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-14" aria-labelledby="other-cats-heading">
            <h2 id="other-cats-heading" className="font-heading font-semibold text-xl md:text-2xl text-gray-900 mb-5">Other converter categories</h2>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.filter((c) => c.slug !== category.slug).map((c) => (
                <Link key={c.slug} href={`/tools/${c.slug}`} className="px-4 py-2 rounded-lg bg-white border border-gray-200 text-sm text-gray-700 hover:border-cyan-300 hover:text-cyan-700 transition-colors">
                  {c.name}
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>

      <footer className="border-t border-gray-200/60 mt-12">
        <div className="px-4 sm:px-6 lg:px-10 py-8 max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="font-heading font-bold text-base text-gradient-super">FileForge</Link>
          <nav className="flex items-center gap-5 text-xs text-gray-500" aria-label="Footer navigation">
            <Link href="/" className="hover:text-gray-800">All tools</Link>
            <Link href="/about" className="hover:text-gray-800">About</Link>
            <Link href="/privacy" className="hover:text-gray-800">Privacy</Link>
            <Link href="/learn/webp-vs-jpg" className="hover:text-gray-800">Guides</Link>
          </nav>
          <p className="text-xs text-gray-400">© {new Date().getFullYear()} FileForge</p>
        </div>
      </footer>
    </div>
  );
}
