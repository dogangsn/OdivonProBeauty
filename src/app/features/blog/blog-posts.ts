/**
 * Light metadata for the public blog. Kept separate from the article bodies so
 * the route table (and the SEO title/description) does not pull the long texts
 * into the main bundle. Add the URL of a new post to public/sitemap.xml too.
 */
export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  readMinutes: number;
  tag: string;
}

export const BLOG_POSTS: readonly BlogPostMeta[] = [
  {
    slug: 'guzellik-merkezi-randevu-programi-nasil-secilir',
    title: 'Güzellik merkezi randevu programı nasıl seçilir? 10 kriter',
    description:
      'Güzellik merkezi, lazer ve cilt bakım salonları için randevu programı seçerken bakmanız gereken 10 kriter: online randevu, çakışma kontrolü, paket-seans, KVKK ve daha fazlası.',
    date: '2026-11-16',
    readMinutes: 7,
    tag: 'Rehber',
  },
  {
    slug: 'lazer-epilasyon-paket-seans-takibi',
    title: 'Lazer epilasyon merkezlerinde paket ve seans takibi nasıl yapılır?',
    description:
      'Lazer epilasyon paketlerinde kalan seans, seans aralığı, taksit ve cihaz planlamasını defter ve Excel olmadan nasıl takip edeceğinizi adım adım anlatıyoruz.',
    date: '2026-11-16',
    readMinutes: 6,
    tag: 'Lazer epilasyon',
  },
  {
    slug: 'randevuya-gelmeyen-musteri-iptal-oranini-dusurme',
    title: 'Randevuya gelmeyen müşteriler: iptal oranını düşürmenin 7 yolu',
    description:
      'Gelmeyen müşteriler ve son dakika iptalleri salonunuza ciddi gelir kaybettirir. Hatırlatma, kapora, bekleme listesi ve net kurallarla bu oranı düşürmenin 7 pratik yolu.',
    date: '2026-11-16',
    readMinutes: 6,
    tag: 'İşletme',
  },
  {
    slug: 'instagram-whatsapp-online-randevu-alma',
    title: 'Instagram ve WhatsApp üzerinden online randevu almak: salonlar için rehber',
    description:
      'Instagram profilinize ve WhatsApp hattınıza randevu linki ekleyerek mesaj trafiğini azaltın. Kurulum adımları, örnek mesajlar ve yapay zekâ asistanı ile otomatik randevu.',
    date: '2026-11-16',
    readMinutes: 6,
    tag: 'Online randevu',
  },
];

export const findBlogPost = (slug: string | null | undefined): BlogPostMeta | undefined =>
  BLOG_POSTS.find((post) => post.slug === slug);
