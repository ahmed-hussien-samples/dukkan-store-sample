import Link from 'next/link';
import type { Locale } from '@/lib/i18n';

const copy = {
  blurb: {
    en: 'Homeware, bags and sound from small makers, at fair prices and with honest descriptions.',
    ar: 'حاجات للبيت والشنطة من صنّاع صغيرين، بأسعار عادلة ووصف صادق لكل منتج.',
  },
  shop: { en: 'Shop', ar: 'المتجر' },
  all: { en: 'All products', ar: 'كل المنتجات' },
  homeware: { en: 'Homeware', ar: 'البيت' },
  bags: { en: 'Bags', ar: 'الشنط' },
  audio: { en: 'Audio', ar: 'الصوت' },
  help: { en: 'Help', ar: 'المساعدة' },
  shipping: { en: 'Shipping and returns', ar: 'الشحن والإرجاع' },
  contact: { en: 'Contact us', ar: 'اتصل بنا' },
  credits: { en: 'Photo credits', ar: 'حقوق الصور' },
  reach: { en: 'Reach us', ar: 'تواصل' },
  city: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
  note: {
    en: 'Sample template: product names, prices and reviews are fictional. Photos are real and openly licensed.',
    ar: 'قالب تجريبي: أسماء المنتجات والأسعار والمراجعات خيالية. الصور حقيقية بترخيص مفتوح.',
  },
  payments: { en: 'Sample payments: cash on delivery, mobile wallets', ar: 'طرق دفع تجريبية: كاش عند الاستلام، محافظ إلكترونية' },
};

export function SiteFooter({ locale }: { locale: Locale }) {
  const l = (key: keyof typeof copy) => copy[key][locale];
  const year = 2026;
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot">
          <div>
            <div className="logo" style={{ textAlign: 'start', marginBottom: '.7rem' }}>
              Dukkan
            </div>
            <p className="muted" style={{ maxWidth: '32ch' }}>
              {l('blurb')}
            </p>
          </div>
          <div>
            <h4>{l('shop')}</h4>
            <ul>
              <li>
                <Link href={`/${locale}/shop`}>{l('all')}</Link>
              </li>
              <li>
                <Link href={`/${locale}/shop?c=home`}>{l('homeware')}</Link>
              </li>
              <li>
                <Link href={`/${locale}/shop?c=bags`}>{l('bags')}</Link>
              </li>
              <li>
                <Link href={`/${locale}/shop?c=audio`}>{l('audio')}</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>{l('help')}</h4>
            <ul>
              <li>
                <Link href={`/${locale}/shipping`}>{l('shipping')}</Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`}>{l('contact')}</Link>
              </li>
              <li>
                <Link href={`/${locale}/credits`}>{l('credits')}</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>{l('reach')}</h4>
            <ul>
              <li>
                <a href="mailto:hello@example.com">hello@example.com</a>
              </li>
              <li>
                <a href="tel:+201000000000" dir="ltr">
                  +20 100 000 0000
                </a>
              </li>
              <li>{l('city')}</li>
            </ul>
          </div>
        </div>
        <div className="sample-note">{l('note')}</div>
        <div className="foot-bottom">
          <span>© {year} Dukkan</span>
          <span>{l('payments')}</span>
        </div>
      </div>
    </footer>
  );
}
