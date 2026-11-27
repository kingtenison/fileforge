import type { Metadata } from 'next';
import CategoryPage, { generateCategoryMetadata } from '@/components/CategoryPage';
import { CATEGORIES } from '@/lib/tools';

const category = CATEGORIES.find((c) => c.slug === 'pdf')!;

export const metadata: Metadata = generateCategoryMetadata(category);

export default function PdfToolsPage() {
  return <CategoryPage category={category} />;
}
