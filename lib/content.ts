import type { Bi, Locale } from './i18n';

export type Category = 'home' | 'bags' | 'audio';

export type Product = {
  slug: string;
  name: Bi;
  desc: Bi;
  price: number;
  oldPrice?: number;
  category: Category;
  image: string;
  gallery: string[];
  tag?: 'new' | 'sale';
  specs: { k: Bi; v: Bi }[];
  story: Bi;
};

export const categories: { id: Category; name: Bi; blurb: Bi; image: string; count: number }[] = [
  { id: 'home', name: { en: 'Homeware', ar: 'البيت' }, blurb: { en: 'Baskets, boards and vases for every corner.', ar: 'سبت وألواح وفازات لكل ركن في البيت.' }, image: '/img/board.jpg', count: 3 },
  { id: 'bags', name: { en: 'Bags', ar: 'الشنط' }, blurb: { en: 'Totes and backpacks that take a working day.', ar: 'شنط كتان وشُنط ظهر تتحمل الشغل اليومي.' }, image: '/img/tote.jpg', count: 3 },
  { id: 'audio', name: { en: 'Audio', ar: 'الصوت' }, blurb: { en: 'Headphones for home and travel, wired and wireless.', ar: 'هيدفون للبيت والسفر، سلكي ولاسلكي.' }, image: '/img/headphones1.jpg', count: 2 },
];

export const products: Product[] = [
  {
    slug: 'ceramic-vase',
    name: { en: 'Ceramic vase', ar: 'فازة سيراميك' },
    desc: { en: 'Glazed stoneware, 28 cm tall.', ar: 'ستون وير مزجّج، ٢٨ سم.' },
    price: 520,
    category: 'home',
    image: '/img/vase.jpg',
    gallery: ['/img/vase.jpg', '/img/board.jpg'],
    tag: 'new',
    specs: [
      { k: { en: 'Material', ar: 'الخامة' }, v: { en: 'Glazed stoneware', ar: 'ستون وير مزجّج' } },
      { k: { en: 'Height', ar: 'الارتفاع' }, v: { en: '28 cm', ar: '٢٨ سم' } },
      { k: { en: 'Care', ar: 'العناية' }, v: { en: 'Hand wash, not dishwasher safe', ar: 'غسل باليد، مش آمن في غسالة الأطباق' } },
    ],
    story: { en: 'Thrown on a wheel in a two-person workshop in Fustat, then glazed in a matte sand tone that varies slightly from piece to piece.', ar: 'معمولة على العجلة في ورشة من شخصين في الفسطاط، ومزجّجة بلون رملي مطفي بيختلف شوية من قطعة للتانية.' },
  },
  {
    slug: 'canvas-tote',
    name: { en: 'Two-tone canvas tote', ar: 'شنطة كتان بلونين' },
    desc: { en: 'Heavy cotton, inside pocket, carries 12 kg.', ar: 'قطن تقيل، جيب داخلي، بتشيل ١٢ كيلو.' },
    price: 290,
    category: 'bags',
    image: '/img/tote.jpg',
    gallery: ['/img/tote.jpg', '/img/backpack.jpg'],
    tag: 'new',
    specs: [
      { k: { en: 'Material', ar: 'الخامة' }, v: { en: '18 oz cotton canvas', ar: 'قطن كانفس ١٨ أونصة' } },
      { k: { en: 'Size', ar: 'المقاس' }, v: { en: '38 × 42 cm', ar: '٣٨ × ٤٢ سم' } },
      { k: { en: 'Load', ar: 'الحمل' }, v: { en: 'Up to 12 kg', ar: 'لحد ١٢ كيلو' } },
    ],
    story: { en: 'Cut and stitched in a small bag workshop in Shubra. The base is doubled so a laptop and a week of groceries do not fight each other.', ar: 'مقصوصة ومخيطة في ورشة شنط صغيرة في شبرا. القاعدة مزدوجة عشان اللابتوب وأغراض الأسبوع ميتخانقوش.' },
  },
  {
    slug: 'folding-headphones',
    name: { en: 'Folding headphones', ar: 'هيدفون بيتطبق' },
    desc: { en: 'Light, folds flat for travel.', ar: 'خفيف وبيتطبق للسفر.' },
    price: 980,
    oldPrice: 1200,
    category: 'audio',
    image: '/img/headphones1.jpg',
    gallery: ['/img/headphones1.jpg', '/img/headphones3.jpg'],
    tag: 'sale',
    specs: [
      { k: { en: 'Type', ar: 'النوع' }, v: { en: 'Closed back, wired 3.5 mm', ar: 'مقفول من ورا، سلك ٣.٥ مم' } },
      { k: { en: 'Weight', ar: 'الوزن' }, v: { en: '210 g', ar: '٢١٠ جرام' } },
      { k: { en: 'Cable', ar: 'الكابل' }, v: { en: '1.4 m, detachable', ar: '١.٤ متر، بيتفصل' } },
    ],
    story: { en: 'A travel pair that folds into its own ear cups. We stock it because the hinge is metal, not the plastic one that snaps on the cheap models.', ar: 'هيدفون سفر بيتطبق جوه السماعات نفسها. بنبيعه لأن المفصلة معدن مش البلاستيك اللي بيتكسر في الموديلات الرخيصة.' },
  },
  {
    slug: 'woven-basket',
    name: { en: 'Hand-woven basket', ar: 'سبت منسوج باليد' },
    desc: { en: 'Natural fibre, for laundry or storage.', ar: 'ألياف طبيعية، للغسيل أو التخزين.' },
    price: 380,
    oldPrice: 450,
    category: 'home',
    image: '/img/basket.jpg',
    gallery: ['/img/basket.jpg', '/img/vase.jpg'],
    tag: 'sale',
    specs: [
      { k: { en: 'Material', ar: 'الخامة' }, v: { en: 'Palm leaf and cotton rope', ar: 'ورق نخل وحبل قطن' } },
      { k: { en: 'Size', ar: 'المقاس' }, v: { en: '42 × 32 cm', ar: '٤٢ × ٣٢ سم' } },
      { k: { en: 'Made in', ar: 'بلد الصنع' }, v: { en: 'Fayoum', ar: 'الفيوم' } },
    ],
    story: { en: 'Woven by a family workshop in Fayoum that has been making these for three generations. No two are exactly the same size.', ar: 'منسوج في ورشة عائلية في الفيوم بتعمل الشغل ده من تلات أجيال. مفيش اتنين بنفس المقاس بالظبط.' },
  },
  {
    slug: 'cutting-board',
    name: { en: 'Beech cutting board', ar: 'لوح تقطيع بيش' },
    desc: { en: 'End-grain beech, 40 × 28 cm.', ar: 'بيش نهاية الحبيبة، ٤٠ × ٢٨ سم.' },
    price: 640,
    category: 'home',
    image: '/img/board.jpg',
    gallery: ['/img/board.jpg', '/img/basket.jpg'],
    specs: [
      { k: { en: 'Wood', ar: 'الخشب' }, v: { en: 'End-grain beech', ar: 'بيش نهاية الحبيبة' } },
      { k: { en: 'Size', ar: 'المقاس' }, v: { en: '40 × 28 × 3 cm', ar: '٤٠ × ٢٨ × ٣ سم' } },
      { k: { en: 'Care', ar: 'العناية' }, v: { en: 'Oil monthly, never soak', ar: 'زيت كل شهر، ومتبلّهوش' } },
    ],
    story: { en: 'End-grain boards are kinder to a knife edge and last longer than the glued strips sold at the same price.', ar: 'ألواح نهاية الحبيبة ألطف على حد السكينة وبتعيش أكتر من الشرائح الملزوقة اللي بتتباع بنفس السعر.' },
  },
  {
    slug: 'everyday-backpack',
    name: { en: 'Everyday backpack', ar: 'شنطة ظهر يومية' },
    desc: { en: '16 litres, laptop sleeve, water resistant.', ar: '١٦ لتر، جيب لابتوب، مقاوم للمية.' },
    price: 1150,
    category: 'bags',
    image: '/img/backpack.jpg',
    gallery: ['/img/backpack.jpg', '/img/tote.jpg'],
    specs: [
      { k: { en: 'Volume', ar: 'السعة' }, v: { en: '16 litres', ar: '١٦ لتر' } },
      { k: { en: 'Laptop', ar: 'اللابتوب' }, v: { en: 'Fits 15 inch', ar: 'بياخد ١٥ بوصة' } },
      { k: { en: 'Fabric', ar: 'القماش' }, v: { en: 'Recycled 600D polyester', ar: 'بوليستر ٦٠٠D معاد تدويره' } },
    ],
    story: { en: 'One big opening, one laptop sleeve, two small pockets. Nothing hidden, nothing to fiddle with on a crowded metro.', ar: 'فتحة واحدة كبيرة، جيب لابتوب، وجيبين صغيرين. مفيش حاجة مستخبية ولا زراير تتلخبط في المترو.' },
  },
  {
    slug: 'studio-headphones',
    name: { en: 'Studio headphones', ar: 'هيدفون استوديو' },
    desc: { en: 'Open back, for mixing at home.', ar: 'مفتوح من ورا، للميكس في البيت.' },
    price: 1450,
    category: 'audio',
    image: '/img/headphones3.jpg',
    gallery: ['/img/headphones3.jpg', '/img/headphones1.jpg'],
    specs: [
      { k: { en: 'Type', ar: 'النوع' }, v: { en: 'Open back, wired', ar: 'مفتوح من ورا، سلك' } },
      { k: { en: 'Impedance', ar: 'المعاوقة' }, v: { en: '80 ohm', ar: '٨٠ أوم' } },
      { k: { en: 'Pads', ar: 'الوسائد' }, v: { en: 'Replaceable velour', ar: 'فيلور بيتغير' } },
    ],
    story: { en: 'Open-back headphones let you hear the room, which is what you want when you mix at home and cannot trust a treated studio.', ar: 'الهيدفون المفتوح بيخليك تسمع الأوضة، وده اللي محتاجه لما تعمل ميكس في البيت ومش ضامن استوديو معالج.' },
  },
  {
    slug: 'court-sneakers',
    name: { en: 'Leather court sneakers', ar: 'كوتشي جلد' },
    desc: { en: 'Full-grain leather, stitched sole.', ar: 'جلد كامل، نعل مخيط.' },
    price: 1890,
    category: 'bags',
    image: '/img/sneakers.jpg',
    gallery: ['/img/sneakers.jpg', '/img/tote.jpg'],
    specs: [
      { k: { en: 'Upper', ar: 'الوش' }, v: { en: 'Full-grain leather', ar: 'جلد كامل' } },
      { k: { en: 'Sole', ar: 'النعل' }, v: { en: 'Stitched rubber', ar: 'مطاط مخيط' } },
      { k: { en: 'Sizes', ar: 'المقاسات' }, v: { en: '39 – 45', ar: '٣٩ – ٤٥' } },
    ],
    story: { en: 'A plain court shoe with a stitched sole, so a cobbler can resole it instead of you replacing the pair.', ar: 'كوتشي بسيط بنعل مخيط، يعني الجزّاد يقدر يغيّر النعل بدل ما تغيّر الجزمة كلها.' },
  },
];

export function productBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export const promises: { title: Bi; body: Bi }[] = [
  { title: { en: 'Fast delivery', ar: 'توصيل سريع' }, body: { en: 'Two to four working days across Egypt.', ar: '٢ – ٤ أيام عمل في كل مصر.' } },
  { title: { en: '14-day returns', ar: 'إرجاع ١٤ يوم' }, body: { en: 'Changed your mind? Send it back unused.', ar: 'غيّرت رأيك؟ رجّعه مش مستعمل.' } },
  { title: { en: 'Checked before it ships', ar: 'بنفحص قبل الشحن' }, body: { en: 'Every item is inspected and packed by hand.', ar: 'كل قطعة بتتفحص وتتغلف بالإيد.' } },
  { title: { en: 'One clear price', ar: 'سعر واضح' }, body: { en: 'The price on the product includes tax.', ar: 'السعر على المنتج شامل الضريبة.' } },
];

export function formatPrice(value: number, locale: Locale): string {
  const n = new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-EG', { maximumFractionDigits: 0 }).format(value);
  return locale === 'ar' ? `${n} ج.م` : `EGP ${n}`;
}
