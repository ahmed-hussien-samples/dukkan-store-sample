import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AddToCart } from '@/components/AddToCart';
import { ProductCard } from '@/components/ProductCard';
import { formatPrice, productBySlug, products } from '@/lib/content';
import { isLocale, locales, type Locale } from '@/lib/i18n';

export function generateStaticParams() {
  return locales.flatMap((locale) => products.map((product) => ({ locale, slug: product.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const product = productBySlug(slug);
  if (!product) return { title: 'Not found' };
  return {
    title: product.name[locale],
    description: product.desc[locale],
    openGraph: { images: [product.image] },
  };
}

const copy = {
  home: { en: 'Home', ar: 'الرئيسية' },
  shop: { en: 'Shop', ar: 'المتجر' },
  add: { en: 'Add to bag', ar: 'ضيف للسلة' },
  added: { en: 'Added to bag', ar: 'تمت الإضافة' },
  story: { en: 'Where it comes from', ar: 'مصدر المنتج' },
  delivery: { en: 'Delivery and returns', ar: 'التوصيل والإرجاع' },
  deliveryBody: {
    en: 'Ships in 1 working day, arrives in 2-4. Free over EGP 1,000. Unused items go back within 14 days, and we pay the return label if the fault is ours.',
    ar: 'بيتشحن في يوم عمل، وبيوصل في ٢ - ٤ أيام. مجاني فوق ١٠٠٠ جنيه. المنتج غير المستعمل بيرجع في ١٤ يوم، وإحنا بنتحمل شحن الإرجاع لو العيب مننا.',
  },
  related: { en: 'Goes with this', ar: 'بيتماشى مع ده' },
  tax: { en: 'Price includes tax', ar: 'السعر شامل الضريبة' },
};

export default async function ProductPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const product = productBySlug(slug);
  if (!product) notFound();

  const sameCategory = products.filter((p) => p.slug !== product.slug && p.category === product.category);
  const others = (sameCategory.length ? sameCategory : products.filter((p) => p.slug !== product.slug)).slice(0, 3);

  return (
    <>
      <section className="section" style={{ paddingTop: 'clamp(1.6rem,3vw,2.4rem)' }}>
        <div className="wrap">
          <p className="breadcrumb">
            <Link href={`/${locale}`}>{copy.home[locale]}</Link> / <Link href={`/${locale}/shop`}>{copy.shop[locale]}</Link> /{' '}
            {product.name[locale]}
          </p>
          <div className="pd">
            <div className="pd-main">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={product.gallery[0]} alt={product.name[locale]} />
              <div className="gallery" style={{ marginTop: '.6rem' }}>
                {product.gallery.slice(1).map((src) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={src} src={src} alt={product.name[locale]} loading="lazy" />
                ))}
              </div>
            </div>
            <div className="pd-side">
              <h1 style={{ fontSize: 'clamp(1.9rem,3.4vw,2.8rem)' }}>{product.name[locale]}</h1>
              <p className="lead">{product.desc[locale]}</p>
              <div className="price">
                {formatPrice(product.price, locale)}
                {product.oldPrice ? <s>{formatPrice(product.oldPrice, locale)}</s> : null}
              </div>
              <p className="muted" style={{ fontSize: '.84rem', marginTop: '-.4rem' }}>
                {copy.tax[locale]}
              </p>
              <AddToCart
                slug={product.slug}
                label={copy.add[locale]}
                addedLabel={copy.added[locale]}
                variant="solid"
              />
              <dl className="spec">
                {product.specs.map((spec) => (
                  <div key={spec.k.en}>
                    <dt className="k">{spec.k[locale]}</dt>
                    <dd style={{ margin: 0 }}>{spec.v[locale]}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <h3 style={{ fontSize: '1rem', marginBottom: '.4rem' }}>{copy.story[locale]}</h3>
                <p className="muted" style={{ fontSize: '.92rem' }}>
                  {product.story[locale]}
                </p>
              </div>
              <div>
                <h3 style={{ fontSize: '1rem', marginBottom: '.4rem' }}>{copy.delivery[locale]}</h3>
                <p className="muted" style={{ fontSize: '.92rem' }}>
                  {copy.deliveryBody[locale]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section rule">
        <div className="wrap">
          <div className="sec-head">
            <h2>{copy.related[locale]}</h2>
            <Link className="link-u" href={`/${locale}/shop`}>
              {copy.shop[locale]}
            </Link>
          </div>
          <div className="grid">
            {others.map((item) => (
              <ProductCard key={item.slug} product={item} locale={locale} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
