import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { t } from '@/lib/i18n';
import { formatPrice, type Product } from '@/lib/content';
import { AddToCart } from './AddToCart';

const labels = {
  new: { en: 'New', ar: 'جديد' },
  sale: { en: 'Sale', ar: 'خصم' },
  add: { en: 'Add', ar: 'ضيف للسلة' },
  added: { en: 'Added', ar: 'تمت الإضافة' },
};

export function ProductCard({ product, locale }: { product: Product; locale: Locale }) {
  const tag = product.tag;
  return (
    <article className="card">
      <Link className="thumb" href={`/${locale}/product/${product.slug}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={t(product.name, locale)} loading="lazy" />
        {tag ? <span className={tag === 'sale' ? 'tag tag--sale' : 'tag'}>{t(labels[tag], locale)}</span> : null}
      </Link>
      <h3>
        <Link href={`/${locale}/product/${product.slug}`}>{t(product.name, locale)}</Link>
      </h3>
      <p className="desc">{t(product.desc, locale)}</p>
      <div className="price">
        {formatPrice(product.price, locale)}
        {product.oldPrice ? <s>{formatPrice(product.oldPrice, locale)}</s> : null}
      </div>
      <AddToCart slug={product.slug} label={t(labels.add, locale)} addedLabel={t(labels.added, locale)} />
    </article>
  );
}
