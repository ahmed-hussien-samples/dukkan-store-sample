import Link from 'next/link';
import type { Metadata } from 'next';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Shipping and returns',
  description: 'Delivery times and fees across Egypt, how returns work, and what to do if something arrives damaged.',
};

const copy = {
  crumb: { en: 'Shipping and returns', ar: 'الشحن والإرجاع' },
  title: { en: 'Delivery, returns, and what we cover', ar: 'التوصيل والإرجاع واللي بنتحمله' },
  lead: {
    en: 'Everything below is a sample policy for this template. A real store would put its own courier rates and return window here.',
    ar: 'كل اللي تحت سياسة تجريبية للقالب ده. المتجر الحقيقي بيحط أسعار الشحن ومدة الإرجاع بتاعته هنا.',
  },
  ratesHead: { en: 'Delivery rates', ar: 'أسعار التوصيل' },
  th: { area: { en: 'Area', ar: 'المنطقة' }, time: { en: 'Time', ar: 'المدة' }, cost: { en: 'Cost', ar: 'التكلفة' } },
  rows: [
    { area: { en: 'Cairo and Giza', ar: 'القاهرة والجيزة' }, time: { en: '1-2 working days', ar: '١ - ٢ يوم عمل' }, cost: 'EGP 60' },
    { area: { en: 'Alexandria, Delta', ar: 'الإسكندرية والدلتا' }, time: { en: '2-3 working days', ar: '٢ - ٣ أيام عمل' }, cost: 'EGP 75' },
    { area: { en: 'Upper Egypt', ar: 'الصعيد' }, time: { en: '3-4 working days', ar: '٣ - ٤ أيام عمل' }, cost: 'EGP 90' },
    { area: { en: 'Orders over EGP 1,000', ar: 'طلبات فوق ١٠٠٠ جنيه' }, time: { en: 'Same as above', ar: 'زي اللي فوق' }, cost: { en: 'Free', ar: 'مجاني' } },
  ],
  returnsHead: { en: 'Returns', ar: 'الإرجاع' },
  returnsBody: {
    en: 'Unused items go back within 14 days of delivery, in the original packing, with the tags on. We refund to the original payment method within 5 working days of receiving the parcel. If the item arrived damaged or is not what you ordered, we pay the return label and replace it.',
    ar: 'المنتج غير المستعمل بيرجع في خلال ١٤ يوم من الاستلام، بتغليفه الأصلي والتاج عليه. بنرجّع الفلوس بنفس طريقة الدفع في خلال ٥ أيام عمل من استلام الشحنة. لو المنتج وصل تالف أو مش اللي طلبته، إحنا بنتحمل شحن الإرجاع وبنستبدله.',
  },
  faqHead: { en: 'Questions we get', ar: 'أسئلة بتتكرر' },
  faq: [
    {
      q: { en: 'Can I pay cash on delivery?', ar: 'أقدر أدفع كاش عند الاستلام؟' },
      a: {
        en: 'Yes, for orders under EGP 3,000. Above that we ask for a card or a wallet payment so the courier is not carrying large sums.',
        ar: 'أه، للطلبات أقل من ٣٠٠٠ جنيه. فوق كده بنطلب دفع بكارت أو محفظة عشان المندوب ميشيلش مبالغ كبيرة.',
      },
    },
    {
      q: { en: 'Do you ship outside Egypt?', ar: 'بتشحنوا بره مصر؟' },
      a: { en: 'Not yet. This template is set up for one country; adding a second zone is a rate table and a customs note.', ar: 'لسه لأ. القالب ده متظبط لبلد واحدة؛ إضافة منطقة تانية بتحتاج جدول أسعار وملاحظة جمركية.' },
    },
    {
      q: { en: 'What if I am not home?', ar: 'لو مش موجود في البيت؟' },
      a: {
        en: 'The courier calls before arriving and tries twice on different days. After two failed attempts the parcel comes back to us and we refund the item, not the delivery fee.',
        ar: 'المندوب بيتصل قبل ما يوصل وبيحاول مرتين في أيام مختلفة. بعد محاولتين فاشلتين الشحنة بترجع لنا وبنرجّع سعر المنتج مش الشحن.',
      },
    },
  ],
  contact: { en: 'Something wrong with an order?', ar: 'في مشكلة في طلب؟' },
  contactCta: { en: 'Contact us', ar: 'كلمنا' },
};

export default async function ShippingPage({ params }: { params: Promise<{ locale: string }> }) {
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
          <h2 style={{ marginBottom: '1.2rem' }}>{copy.ratesHead[locale]}</h2>
          <table className="table">
            <thead>
              <tr>
                <th>{copy.th.area[locale]}</th>
                <th>{copy.th.time[locale]}</th>
                <th>{copy.th.cost[locale]}</th>
              </tr>
            </thead>
            <tbody>
              {copy.rows.map((row) => (
                <tr key={row.area.en}>
                  <td>{row.area[locale]}</td>
                  <td>{row.time[locale]}</td>
                  <td>{typeof row.cost === 'string' ? row.cost : row.cost[locale]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section rule">
        <div className="wrap two-col">
          <div>
            <h2>{copy.returnsHead[locale]}</h2>
            <p className="lead" style={{ marginTop: '.8rem' }}>
              {copy.returnsBody[locale]}
            </p>
            <Link className="btn" href={`/${locale}/contact`} style={{ marginTop: '1.2rem' }}>
              {copy.contactCta[locale]}
            </Link>
          </div>
          <div>
            <h3 style={{ marginBottom: '.6rem' }}>{copy.faqHead[locale]}</h3>
            <div className="qa">
              {copy.faq.map((item) => (
                <details key={item.q.en}>
                  <summary>{item.q[locale]}</summary>
                  <p>{item.a[locale]}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
