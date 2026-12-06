import Link from 'next/link';
import type { Metadata } from 'next';
import { ProductCard } from '@/components/ProductCard';
import { categories, products, promises } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Dukkan — Everyday things, made to last',
  description:
    'Homeware, bags and audio from small makers. Free delivery over EGP 1,000 and 14 days to change your mind.',
};

const copy = {
  kicker: { en: 'Spring collection', ar: 'مجموعة الربيع' },
  title: { en: 'Everyday things, made to last.', ar: 'حاجات يومية، معمولة تعيش.' },
  lead: {
    en: 'Homeware, bags, shoes and sound from small makers. Fair prices, free delivery over EGP 1,000, and 14 days to change your mind.',
    ar: 'أواني البيت والشنط والصوت من صنّاع صغيرين. أسعار عادلة، توصيل مجاني فوق ١٠٠٠ جنيه، و١٤ يوم تغيّر رأيك فيهم.',
  },
  cta: { en: 'Shop the collection', ar: 'اتفرج على المجموعة' },
  story: { en: 'Our story', ar: 'حكايتنا' },
  newIn: { en: 'New in', ar: 'وصل حديثاً' },
  catsHead: { en: 'Start with a room, a bag or a sound', ar: 'ابدأ من الأوضة، الشنطة، أو الصوت' },
  allCollections: { en: 'All collections', ar: 'كل الأقسام' },
  popular: { en: 'Popular right now', ar: 'مطلوب دلوقتي' },
  allProducts: { en: 'All products', ar: 'كل المنتجات' },
  workshop: { en: 'From the workshop', ar: 'من الورشة' },
  workshopHead: { en: 'We buy from people we can call', ar: 'بنشتري من ناس نقدر نتصل بيهم' },
  workshopBody: {
    en: 'Every product on the site has a maker we know by name. If something arrives different from the description, we replace it at our cost and we take it up with the workshop ourselves.',
    ar: 'كل منتج على الموقع بنعرف مين عمله وفين. لو حاجة وصلتك مش زي الوصف، بنستبدلها على حسابنا وإحنا اللي بنتكلم مع الورشة.',
  },
  readStory: { en: 'Read our story', ar: 'اقرأ حكايتنا' },
  newsletter: { en: 'Newsletter', ar: 'النشرة' },
  newsHead: { en: 'New arrivals, once a month', ar: 'وصل حديثاً، مرة في الشهر' },
  newsBody: {
    en: 'One email a month with new pieces and a subscriber discount. No ads, and we never share your address.',
    ar: 'إيميل واحد في الشهر بمنتجات جديدة وخصم للمشتركين. مفيش إعلانات ولا مشاركة لإيميلك.',
  },
  subscribe: { en: 'Subscribe', ar: 'اشترك' },
  products: { en: 'products', ar: 'منتج' },
  ticker: {
    en: ['Delivery in 2–4 working days', 'Plastic-free packing', '14-day returns', 'Cash on delivery available'],
    ar: ['توصيل ٢ – ٤ أيام عمل', 'تغليف بدون بلاستيك', 'إرجاع خلال ١٤ يوم', 'دفع عند الاستلام متاح'],
  },
};

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const l = (key: keyof typeof copy) => copy[key][locale] as string;
  const popular = products.slice(0, 4);
  const ticker = copy.ticker[locale];

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">{l('kicker')}</p>
            <h1>{l('title')}</h1>
            <p className="lead">{l('lead')}</p>
            <div className="hero-actions">
              <Link className="btn" href={`/${locale}/shop`}>
                {l('cta')}
              </Link>
              <Link className="link-u" href={`/${locale}/about`}>
                {l('story')}
              </Link>
            </div>
          </div>
          <div className="hero-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="tall" src="/img/vase.jpg" alt={locale === 'ar' ? 'فازة سيراميك' : 'Ceramic vase'} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="short" src="/img/tote.jpg" alt={locale === 'ar' ? 'شنطة كتان' : 'Canvas tote bag'} />
            <span className="badge">{l('newIn')}</span>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div>
          {[...ticker, ...ticker, ...ticker].map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <h2>{l('catsHead')}</h2>
            <Link className="link-u" href={`/${locale}/shop`}>
              {l('allCollections')}
            </Link>
          </div>
        </div>
        <div className="cats">
          {categories.map((cat) => (
            <Link className="cat" key={cat.id} href={`/${locale}/shop?c=${cat.id}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cat.image} alt={cat.name[locale]} loading="lazy" />
              <h3>{cat.name[locale]}</h3>
              <p>{cat.blurb[locale]}</p>
              <span>
                {cat.count} {l('products')} →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <h2>{l('popular')}</h2>
            <Link className="link-u" href={`/${locale}/shop`}>
              {l('allProducts')}
            </Link>
          </div>
          <div className="grid">
            {popular.map((product) => (
              <ProductCard key={product.slug} product={product} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="editorial">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/board.jpg" alt={locale === 'ar' ? 'لوح تقطيع خشب' : 'Wooden cutting board'} loading="lazy" />
            <div className="body">
              <p className="kicker">{l('workshop')}</p>
              <h2>{l('workshopHead')}</h2>
              <p className="lead">{l('workshopBody')}</p>
              <Link className="btn btn--line" href={`/${locale}/about`}>
                {l('readStory')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section rule">
        <div className="wrap">
          <div className="promises">
            {promises.map((promise) => (
              <div className="promise" key={promise.title.en}>
                <h3>{promise.title[locale]}</h3>
                <p>{promise.body[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="editorial" style={{ gridTemplateColumns: '.9fr 1.1fr' }}>
            <div className="body">
              <p className="kicker">{l('newsletter')}</p>
              <h2>{l('newsHead')}</h2>
              <p className="lead">{l('newsBody')}</p>
              <form className="news">
                <input type="email" required placeholder="you@example.com" aria-label="Email" />
                <button className="btn" type="submit">
                  {l('subscribe')}
                </button>
              </form>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/backpack.jpg" alt={locale === 'ar' ? 'شنطة ظهر' : 'Backpack'} loading="lazy" />
          </div>
        </div>
      </section>
    </>
  );
}
