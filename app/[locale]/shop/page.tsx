import type { Metadata } from 'next';
import { ShopFilters } from '@/components/ShopFilters';
import { categories, products } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Shop',
  description: 'Homeware, bags, shoes and audio from small makers. Sample store catalogue with filters.',
};

const copy = {
  crumb: { en: 'Shop', ar: 'المتجر' },
  title: { en: 'Everything in the shop', ar: 'كل حاجة في المتجر' },
  lead: {
    en: 'Eight products across three collections. Prices include tax, delivery is free over EGP 1,000, and everything can go back within 14 days.',
    ar: 'تمانية منتجات في تلات أقسام. الأسعار شاملة الضريبة، والتوصيل مجاني فوق ١٠٠٠ جنيه، وكل حاجة ترجع في خلال ١٤ يوم.',
  },
};

export default async function ShopPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="breadcrumb">
            <a href={`/${locale}`}>{locale === 'ar' ? 'الرئيسية' : 'Home'}</a> / {copy.crumb[locale]}
          </p>
          <h1>{copy.title[locale]}</h1>
          <p className="lead" style={{ marginTop: '.8rem' }}>
            {copy.lead[locale]}
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <ShopFilters
            products={products}
            categories={categories.map((c) => ({ id: c.id, name: c.name }))}
            locale={locale}
          />
        </div>
      </section>
    </>
  );
}
