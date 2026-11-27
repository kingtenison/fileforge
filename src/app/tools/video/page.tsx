import type { Metadata } from 'next';
import CategoryPage, { generateCategoryMetadata } from '@/components/CategoryPage';
import { CATEGORIES } from '@/lib/tools';

const category = CATEGORIES.find((c) => c.slug === 'video')!;

export const metadata: Metadata = generateCategoryMetadata(category);

export default function VideoToolsPage() {
  return <CategoryPage category={category} />;
}
