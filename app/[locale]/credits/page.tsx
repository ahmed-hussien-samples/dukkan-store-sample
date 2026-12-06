import Link from 'next/link';
import type { Metadata } from 'next';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Photo credits',
  description: 'Sources and licences for the photographs used on this sample store.',
};

const photos = [
  { file: 'Ceramic vase (2024-02-06) 03.jpg', author: 'Vyacheslav Kirillin', licence: 'CC BY-SA 4.0' },
  { file: 'Canvas two-tone tote Navy and Natural7 (9038437258).jpg', author: 'Tom Beatty', licence: 'CC BY 2.0' },
  { file: 'Headphones on wood in black and white (Unsplash).jpg', author: 'Corey Blaz (blazphoto)', licence: 'CC0' },
  { file: 'Headphones 3.jpg', author: 'Akb48akb', licence: 'CC BY-SA 3.0' },
  { file: 'Hand woven basket 01.jpg', author: 'BalukuBrian', licence: 'CC BY-SA 4.0' },
  { file: 'Wooden cutting board 2017.jpg', author: 'Fructibus', licence: 'CC0' },
  { file: 'Trendy Backpack (Unsplash).jpg', author: 'Crew crew', licence: 'CC0' },
  { file: 'Professional Sneakers - Sneakers for hostesses, pilots and other professionals.jpg', author: 'Ricardovfo', licence: 'CC BY-SA 4.0' },
];

export default async function CreditsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="breadcrumb">
            <Link href={`/${locale}`}>{ar ? 'الرئيسية' : 'Home'}</Link> / {ar ? 'حقوق الصور' : 'Photo credits'}
          </p>
          <h1>{ar ? 'حقوق الصور' : 'Photo credits'}</h1>
          <p className="lead" style={{ marginTop: '.8rem' }}>
            {ar
              ? 'كل الصور في الموقع حقيقية ومن ويكيميديا كومنز بتراخيص مفتوحة. أسماء المنتجات والأسعار والمراجعات خيالية.'
              : 'Every photo on this site is real and comes from Wikimedia Commons under an open licence. Product names, prices and reviews are fictional.'}
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap" style={{ maxWidth: '860px' }}>
          <table className="table">
            <thead>
              <tr>
                <th>{ar ? 'الملف' : 'File'}</th>
                <th>{ar ? 'المصور' : 'Author'}</th>
                <th>{ar ? 'الترخيص' : 'Licence'}</th>
              </tr>
            </thead>
            <tbody>
              {photos.map((photo) => (
                <tr key={photo.file}>
                  <td>{photo.file}</td>
                  <td>{photo.author}</td>
                  <td dir="ltr">{photo.licence}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="muted" style={{ marginTop: '1rem', fontSize: '.88rem' }}>
            {ar ? 'مصدر الملفات ونص التراخيص: ' : 'Source files and licence text: '}
            <a href="https://commons.wikimedia.org/" target="_blank" rel="noopener noreferrer">
              commons.wikimedia.org
            </a>
          </p>
          <Link className="btn btn--line" href={`/${locale}`} style={{ marginTop: '1.4rem' }}>
            {ar ? 'رجوع للرئيسية' : 'Back to home'}
          </Link>
        </div>
      </section>
    </>
  );
}
