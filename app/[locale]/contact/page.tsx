import Link from 'next/link';
import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Ask about an order, a product or a return. Sample contact page with a working form layout.',
};

const copy = {
  crumb: { en: 'Contact', ar: 'تواصل' },
  title: { en: 'Talk to a person', ar: 'كلم حد من الفريق' },
  lead: {
    en: 'One inbox, answered Sunday to Thursday between 10 am and 6 pm. Most order questions get a reply the same day.',
    ar: 'بريد واحد، بنرد عليه من السبت للخميس من ١٠ لـ ٦. أغلب أسئلة الطلبات بنرد عليها في نفس اليوم.',
  },
  formHead: { en: 'Send a message', ar: 'ابعت رسالة' },
  detailsHead: { en: 'Other ways', ar: 'طرق تانية' },
  email: { en: 'Email', ar: 'الإيميل' },
  phone: { en: 'Phone and WhatsApp', ar: 'تليفون وواتساب' },
  hours: { en: 'Hours', ar: 'المواعيد' },
  hoursValue: { en: 'Sunday to Thursday, 10:00 - 18:00', ar: 'السبت للخميس، ١٠:٠٠ - ١٨:٠٠' },
  address: { en: 'Packing desk', ar: 'مكتب التغليف' },
  addressValue: { en: '18 Sample Street, Zamalek, Cairo (by appointment)', ar: '١٨ شارع تجريبي، الزمالك، القاهرة (بموعد)' },
  ordersHead: { en: 'Order questions', ar: 'أسئلة الطلبات' },
  ordersBody: {
    en: 'Have the order number ready (it looks like DK-1042) and we can check the courier status straight away.',
    ar: 'خلي رقم الطلب معاك (شكله زي DK-1042) ونقدر نشوف حالة الشحنة على طول.',
  },
};

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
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
        <div className="wrap two-col">
          <div>
            <h2 style={{ marginBottom: '1rem' }}>{copy.formHead[locale]}</h2>
            <ContactForm locale={locale} />
          </div>
          <div>
            <h2 style={{ marginBottom: '1rem' }}>{copy.detailsHead[locale]}</h2>
            <dl className="spec">
              <div>
                <dt className="k">{copy.email[locale]}</dt>
                <dd style={{ margin: 0 }}>
                  <a href="mailto:hello@example.com">hello@example.com</a>
                </dd>
              </div>
              <div>
                <dt className="k">{copy.phone[locale]}</dt>
                <dd style={{ margin: 0 }}>
                  <a href="tel:+201000000000" dir="ltr">
                    +20 100 000 0000
                  </a>
                </dd>
              </div>
              <div>
                <dt className="k">{copy.hours[locale]}</dt>
                <dd style={{ margin: 0 }}>{copy.hoursValue[locale]}</dd>
              </div>
              <div>
                <dt className="k">{copy.address[locale]}</dt>
                <dd style={{ margin: 0 }}>{copy.addressValue[locale]}</dd>
              </div>
            </dl>
            <div style={{ marginTop: '1.6rem' }}>
              <h3 style={{ fontSize: '1rem', marginBottom: '.4rem' }}>{copy.ordersHead[locale]}</h3>
              <p className="muted" style={{ fontSize: '.92rem' }}>
                {copy.ordersBody[locale]}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
