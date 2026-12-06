import Link from 'next/link';
import type { Metadata } from 'next';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'About',
  description: 'A small shop with clear promises: who makes the products, how we pack them, and what we do when something goes wrong.',
};

const copy = {
  crumb: { en: 'About', ar: 'حكايتنا' },
  title: { en: 'A small shop with clear promises', ar: 'متجر صغير بوعود واضحة' },
  lead: {
    en: 'Dukkan started as a table at a Cairo makers market in 2021. We kept the idea: a short list of things we can stand behind, made by people we can call.',
    ar: 'دكان بدأ كترابيزة في سوق للحرفيين في القاهرة سنة ٢٠٢١. حافظنا على الفكرة: قائمة قصيرة بحاجات نقدر نضمنها، من ناس نقدر نتصل بيهم.',
  },
  valuesHead: { en: 'Three rules we do not bend', ar: 'تلات قواعد مش بنتنازل عنها' },
  values: [
    {
      t: { en: 'Short list, not a catalogue', ar: 'قائمة قصيرة مش كتالوج' },
      b: {
        en: 'Eight products, not eight hundred. If we cannot explain who made it and why it costs what it costs, we do not list it.',
        ar: 'تمانية منتجات مش تمنمية. لو مش قادرين نقول مين عملها وليه سعرها كده، مش بنعرضها.',
      },
    },
    {
      t: { en: 'Describe it honestly', ar: 'الوصف بصدق' },
      b: {
        en: 'Every listing says what the thing is made of, how big it is and what it will not do. The imperfections are in the description, not a surprise in the box.',
        ar: 'كل منتج مكتوب فيه الخامة والمقاس واللي مش هيعمله. العيوب البسيطة مكتوبة في الوصف، مش مفاجأة في الكرتونة.',
      },
    },
    {
      t: { en: 'Fix it ourselves', ar: 'بنصلّحها بنفسنا' },
      b: {
        en: 'A wrong item or a broken hinge is our problem, not yours. We replace it and we talk to the workshop about it.',
        ar: 'المنتج الغلط أو المفصلة المكسورة مشكلتنا إحنا مش مشكلتك. بنستبدلها وبنكلم الورشة.',
      },
    },
  ],
  numbers: [
    { n: '2021', t: { en: 'First market stall', ar: 'أول ترابيزة في سوق' } },
    { n: '8', t: { en: 'Products we stock', ar: 'منتج بنبيعه' } },
    { n: '6', t: { en: 'Workshops we buy from', ar: 'ورش بنشتري منها' } },
    { n: '2-4', t: { en: 'Days to deliver', ar: 'أيام للتوصيل' } },
  ],
  visitHead: { en: 'Where to find us', ar: 'فين تلاقينا' },
  visitBody: {
    en: 'Our workshop and packing desk is in Zamalek, Cairo. There is no shopfront yet, so orders go out by courier. You can collect an order in person by arrangement.',
    ar: 'ورشة التغليف بتاعتنا في الزمالك، القاهرة. مفيش فرع لسه، فالطلبات بتروح بالشحن. تقدر تستلم طلب بنفسك بالتنسيق.',
  },
  cta: { en: 'See the products', ar: 'شوف المنتجات' },
};

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="breadcrumb">
            <Link href={`/${locale}`}>{locale === 'ar' ? 'الرئيسية' : 'Home'}</Link> / {copy.crumb[locale]}
          </p>
          <h1>{copy.title[locale]}</h1>
          <p className="lead" style={{ marginTop: '.8rem' }}>
            {copy.lead[locale]}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="editorial">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/board.jpg" alt={locale === 'ar' ? 'ورشة' : 'Workshop bench'} loading="lazy" />
            <div className="body">
              <h2>{copy.valuesHead[locale]}</h2>
              <div className="stack" style={{ marginTop: '1rem' }}>
                {copy.values.map((value) => (
                  <div className="value" key={value.t.en}>
                    <h3>{value.t[locale]}</h3>
                    <p>{value.b[locale]}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section rule">
        <div className="wrap">
          <div className="three-col" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {copy.numbers.map((item) => (
              <div className="stat" key={item.n}>
                <strong>{item.n}</strong>
                <span>{item.t[locale]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap two-col">
          <div>
            <h2>{copy.visitHead[locale]}</h2>
            <p className="lead" style={{ marginTop: '.8rem' }}>
              {copy.visitBody[locale]}
            </p>
            <Link className="btn" href={`/${locale}/shop`} style={{ marginTop: '1.2rem' }}>
              {copy.cta[locale]}
            </Link>
          </div>
          <div className="editorial" style={{ gridTemplateColumns: '1fr' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/tote.jpg" alt={locale === 'ar' ? 'شنطة' : 'Tote bag'} loading="lazy" />
          </div>
        </div>
      </section>
    </>
  );
}
