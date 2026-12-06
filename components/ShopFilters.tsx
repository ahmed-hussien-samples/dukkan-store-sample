'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { t } from '@/lib/i18n';
import type { Category, Product } from '@/lib/content';
import { ProductCard } from './ProductCard';

type Filter = 'all' | Category;

export function ShopFilters({
  products,
  categories,
  locale,
}: {
  products: Product[];
  categories: { id: Category; name: { en: string; ar: string } }[];
  locale: Locale;
}) {
  const [filter, setFilter] = useState<Filter>('all');
  const chips: { id: Filter; label: string }[] = [
    { id: 'all', label: locale === 'ar' ? 'كل المنتجات' : 'All products' },
    ...categories.map((c) => ({ id: c.id as Filter, label: t(c.name, locale) })),
  ];
  const shown = filter === 'all' ? products : products.filter((p) => p.category === filter);

  return (
    <>
      <div className="filters" role="group" aria-label={locale === 'ar' ? 'تصفية المنتجات' : 'Filter products'}>
        {chips.map((chip) => (
          <button
            key={chip.id}
            type="button"
            className="chip"
            aria-pressed={filter === chip.id}
            onClick={() => setFilter(chip.id)}
          >
            {chip.label}
          </button>
        ))}
      </div>
      <div className="grid">
        {shown.map((product) => (
          <ProductCard key={product.slug} product={product} locale={locale} />
        ))}
      </div>
      <p className="muted" style={{ marginTop: '1.2rem', fontSize: '.86rem' }}>
        {locale === 'ar'
          ? `${shown.length} منتج معروض من ${products.length}.`
          : `Showing ${shown.length} of ${products.length} products.`}
      </p>
    </>
  );
}
