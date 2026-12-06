import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { CartCount } from './CartCount';
import { LocaleSwitch } from './LocaleSwitch';
import { ThemeToggle } from './ThemeToggle';

const copy = {
  promo: { en: 'Free delivery over EGP 1,000 · 14-day returns', ar: 'توصيل مجاني فوق ١٠٠٠ جنيه · إرجاع خلال ١٤ يوم' },
  shop: { en: 'Shop', ar: 'المتجر' },
  about: { en: 'About', ar: 'حكايتنا' },
  shipping: { en: 'Shipping', ar: 'الشحن والإرجاع' },
  contact: { en: 'Contact', ar: 'تواصل' },
  bag: { en: 'Bag', ar: 'السلة' },
  dark: { en: 'Dark', ar: 'ليلي' },
  light: { en: 'Light', ar: 'نهاري' },
  switchTo: { en: 'ع', ar: 'EN' },
};

export function SiteHeader({ locale }: { locale: Locale }) {
  const l = (key: keyof typeof copy) => copy[key][locale];
  return (
    <>
      <div className="promo">{l('promo')}</div>
      <div className="topbar">
        <div className="wrap nav">
          <nav className="nav-side" aria-label="Primary">
            <Link href={`/${locale}/shop`}>{l('shop')}</Link>
            <Link href={`/${locale}/about`}>{l('about')}</Link>
          </nav>
          <Link className="logo" href={`/${locale}`}>
            Dukkan
          </Link>
          <nav className="nav-side right" aria-label="Secondary">
            <Link href={`/${locale}/shipping`}>{l('shipping')}</Link>
            <Link href={`/${locale}/contact`}>{l('contact')}</Link>
            <span className="tools">
              <LocaleSwitch locale={locale} label={l('switchTo')} />
              <ThemeToggle labels={{ dark: l('dark'), light: l('light') }} />
            </span>
            <Link className="bag" href={`/${locale}/shop`}>
              <span>{l('bag')}</span>
              <CartCount />
            </Link>
          </nav>
        </div>
        <div className="wrap mobile-nav">
          <Link href={`/${locale}/shop`}>{l('shop')}</Link>
          <Link href={`/${locale}/about`}>{l('about')}</Link>
          <Link href={`/${locale}/shipping`}>{l('shipping')}</Link>
          <Link href={`/${locale}/contact`}>{l('contact')}</Link>
          <LocaleSwitch locale={locale} label={l('switchTo')} />
          <ThemeToggle labels={{ dark: l('dark'), light: l('light') }} />
          <Link className="bag" href={`/${locale}/shop`}>
            <span>{l('bag')}</span>
            <CartCount />
          </Link>
        </div>
      </div>
    </>
  );
}
