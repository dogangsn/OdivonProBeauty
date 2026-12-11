import { DOCUMENT } from '@angular/common';
import { Component, OnDestroy, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  ConversionTrackingService,
  CtaTarget,
} from '../../core/consent/conversion-tracking.service';
import { SITE_NAME, SITE_URL } from '../../core/seo/site';
import { LiveChatWidget } from '../../shared/components/live-chat/live-chat';

export interface LandingShot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface Showcase {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  points: readonly string[];
  shot: LandingShot;
  icon: string;
}

interface Feature {
  icon: string;
  title: string;
  text: string;
}

interface Faq {
  q: string;
  a: string;
}

const shot = (name: string, alt: string): LandingShot => ({
  src: `landing/${name}.webp`,
  alt,
  width: 1600,
  height: 1000,
});

/**
 * Public promotional page shown at "/" to visitors who are not signed in.
 * Signed-in users are sent to the panel by the route guard. No prices here on purpose.
 */
@Component({
  imports: [RouterLink, LiveChatWidget],
  selector: 'app-landing',
  host: { '(document:keydown.escape)': 'closePreview()' },
  styleUrl: './landing.css',
  templateUrl: './landing.html',
})
export class Landing implements OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly conversions = inject(ConversionTrackingService);
  private readonly faqScript: HTMLScriptElement;

  protected readonly menuOpen = signal(false);
  protected readonly preview = signal<LandingShot | null>(null);
  protected readonly openFaq = signal<number | null>(0);
  protected readonly year = new Date().getFullYear();

  protected readonly heroShot = shot(
    'dashboard',
    'OdivonPro Beauty genel bakış paneli: günün randevuları, ciro eğilimi ve canlı doluluk göstergesi',
  );
  protected readonly mobileShot: LandingShot = {
    src: 'landing/mobile-booking.webp',
    alt: 'Müşterinin telefondan online randevu aldığı sayfa',
    width: 780,
    height: 1328,
  };

  protected readonly highlights = [
    { icon: 'event_available', value: '7/24', label: 'Online randevu' },
    { icon: 'smart_toy', value: 'AI', label: 'WhatsApp randevu asistanı' },
    { icon: 'storefront', value: 'Çoklu', label: 'Şube yönetimi' },
    { icon: 'verified_user', value: 'KVKK', label: 'Uyumlu onam akışı' },
  ] as const;

  protected readonly showcases: readonly Showcase[] = [
    {
      id: 'takvim',
      eyebrow: 'Akıllı randevu takvimi',
      title: 'Uzman, oda ve cihazı tek takvimde planlayın',
      text: 'Haftalık, günlük ve aylık görünümle tüm randevularınızı renkli durumlarla izleyin. Çakışmaları sistem sizin yerinize yakalar.',
      points: [
        'Boş saate tıklayarak hızlı randevu',
        'Uzman, oda ve cihaz çakışma kontrolü',
        'Onaylı, bekleyen ve tamamlanan randevu sayaçları',
      ],
      shot: shot('appointments', 'Haftalık randevu takvimi: uzman ve hizmet bazlı randevular'),
      icon: 'calendar_month',
    },
    {
      id: 'online-randevu',
      eyebrow: 'Randevu linki',
      title: 'Müşterileriniz siz uyurken bile randevu alsın',
      text: 'Size özel randevu linkini Instagram profilinize, WhatsApp’a ve Google işletme sayfanıza ekleyin. Müşteri hizmeti, uzmanı ve boş saati seçer; randevu takviminize düşer.',
      points: [
        'Üyelik ve uygulama gerektirmez',
        'Uzmana özel linkler',
        'Çalışma saatlerine ve izinlere göre gerçek boş saatler',
      ],
      shot: shot(
        'public-booking',
        'Müşterinin hizmet, uzman, gün ve saat seçtiği online randevu sayfası',
      ),
      icon: 'share',
    },
    {
      id: 'ai-asistan',
      eyebrow: 'AI randevu asistanı',
      title: 'Mesajlara yapay zekâ yanıt versin, randevuyu da o oluştursun',
      text: 'Asistan hizmetlerinizi ve boş saatlerinizi bilir. Randevu sayfanızda ve WhatsApp hattınızda müşterilerinizle doğal bir dille konuşur, uygun saati bulur ve randevuyu takvime işler.',
      points: [
        'WhatsApp Business ile entegre',
        'Salonunuza özel talimatlar ve kampanyalar',
        'Aylık mesaj ve randevu istatistikleri',
      ],
      shot: shot('ai-assistant', 'AI randevu asistanı: deneme sohbeti ve oluşturulan randevu'),
      icon: 'smart_toy',
    },
    {
      id: 'musteri',
      eyebrow: 'Müşteri CRM',
      title: 'Her müşterinizi tanıyın, tekrar gelmesini sağlayın',
      text: 'İletişim bilgileri, segment, sağlık beyanı, cilt tipi, paket ve seans geçmişi tek profilde. VIP müşterilerinizi ve kaybetmek üzere olduklarınızı bir bakışta görün.',
      points: [
        'Sağlık beyanı ve dijital onam formları',
        'Cüzdan bakiyesi ve taksit takibi',
        'Segment ve etiketlerle hedefli kampanya',
      ],
      shot: shot('customers', 'Müşteri CRM listesi: segment, iletişim ve durum bilgileri'),
      icon: 'group',
    },
    {
      id: 'raporlar',
      eyebrow: 'Rapor merkezi',
      title: 'İşletmenizin nabzını gerçek verilerle tutun',
      text: 'Ciro, seans doluluğu, uzman performansı, ön görüşmeden satışa dönüşüm ve kasa hareketleri hazır raporlarla önünüzde. Tek tıkla Excel’e aktarın.',
      points: [
        'Ödeme yöntemi ve hizmet grubu kırılımları',
        'Uzman ve personel performansı',
        'Excel / CSV dışa aktarma',
      ],
      shot: shot('reports', 'Rapor merkezi: ciro, seans doluluğu ve ödeme yöntemi dağılımı'),
      icon: 'insights',
    },
  ];

  protected readonly features: readonly Feature[] = [
    {
      icon: 'card_membership',
      title: 'Paket ve seans takibi',
      text: 'Satılan paketleri, kalan seansları ve bitiş tarihlerini otomatik izleyin.',
    },
    {
      icon: 'badge',
      title: 'Personel ve vardiya',
      text: 'Vardiyalar, izinler, prim ve komisyon hesapları tek yerde.',
    },
    {
      icon: 'point_of_sale',
      title: 'Kasa ve tahsilat',
      text: 'Nakit, kart ve havale tahsilatları, faturalar ve giderler.',
    },
    {
      icon: 'inventory_2',
      title: 'Stok ve satın alma',
      text: 'Ürün stokları, kritik seviye uyarıları ve tedarikçi siparişleri.',
    },
    {
      icon: 'campaign',
      title: 'Kampanyalar',
      text: 'Müşteri segmentlerinize özel kampanyalar tanımlayın ve takip edin.',
    },
    {
      icon: 'health_and_safety',
      title: 'Sağlık beyanı ve onam',
      text: 'KVKK ve uygulama onamlarını dijital olarak alın ve saklayın.',
    },
    {
      icon: 'hourglass_top',
      title: 'Bekleme listesi',
      text: 'Dolu saatlere talep toplayın, iptal olunca hemen değerlendirin.',
    },
    {
      icon: 'palette',
      title: 'Tırnak stüdyosu',
      text: 'Tasarım, renk kodu ve garanti takibi nail art uzmanları için.',
    },
    {
      icon: 'admin_panel_settings',
      title: 'Rol ve yetkiler',
      text: 'Resepsiyon, uzman, kasiyer ve yönetici için ayrı yetkiler.',
    },
    {
      icon: 'storefront',
      title: 'Çoklu şube',
      text: 'Tüm şubelerinizi tek hesaptan yönetin, şube bazlı raporlayın.',
    },
    {
      icon: 'devices',
      title: 'Her cihazda',
      text: 'Bilgisayar, tablet ve telefonda çalışır; kurulum gerektirmez.',
    },
    {
      icon: 'person_pin',
      title: 'Müşteri portalı',
      text: 'Müşterileriniz randevularını ve kalan seanslarını kendisi görür.',
    },
  ];

  protected readonly audiences = [
    { icon: 'spa', label: 'Güzellik merkezleri' },
    { icon: 'flare', label: 'Lazer epilasyon' },
    { icon: 'face_retouching_natural', label: 'Cilt bakım klinikleri' },
    { icon: 'back_hand', label: 'Tırnak stüdyoları' },
    { icon: 'self_care', label: 'Spa ve wellness' },
    { icon: 'visibility', label: 'Kaş ve kirpik stüdyoları' },
  ] as const;

  protected readonly steps = [
    {
      icon: 'person_add',
      title: 'Üye olun',
      text: 'E-posta adresinizle birkaç dakikada hesabınızı oluşturun.',
    },
    {
      icon: 'auto_fix_high',
      title: 'Kurulum sihirbazı',
      text: 'Hizmetlerinizi, uzmanlarınızı ve çalışma saatlerinizi hazır şablonlarla ekleyin.',
    },
    {
      icon: 'rocket_launch',
      title: 'Randevu almaya başlayın',
      text: 'Randevu linkinizi paylaşın, takviminiz dolmaya başlasın.',
    },
  ] as const;

  protected readonly faqs: readonly Faq[] = [
    {
      q: 'OdivonPro Beauty nedir?',
      a: 'Güzellik, spa, lazer ve tırnak stüdyoları için geliştirilmiş bulut tabanlı bir yönetim yazılımıdır. Randevu, müşteri, paket-seans, personel, kasa, stok ve raporlamayı tek panelde toplar.',
    },
    {
      q: 'Bilgisayarıma program kurmam gerekiyor mu?',
      a: 'Hayır. OdivonPro Beauty tarayıcıdan çalışır; bilgisayar, tablet ve telefondan giriş yapabilirsiniz. İsterseniz ana ekranınıza uygulama olarak da ekleyebilirsiniz.',
    },
    {
      q: 'Müşterilerim online randevuyu nasıl alıyor?',
      a: 'Size özel bir randevu linki oluşturulur. Müşteriniz linke tıklar, hizmeti, uzmanı, günü ve saati seçer. Üyelik veya uygulama indirmesi gerekmez; randevu takviminize düşer.',
    },
    {
      q: 'AI randevu asistanı ne yapar?',
      a: 'Hizmetlerinizi ve boş saatlerinizi bilen yapay zekâ asistanı, randevu sayfanızda ve WhatsApp hattınızda müşterilerinize yanıt verir, uygun saati bulur ve randevuyu oluşturur.',
    },
    {
      q: 'Birden fazla şubem var, hepsini yönetebilir miyim?',
      a: 'Evet. Tüm şubelerinizi tek hesaptan yönetebilir, şube bazında takvim, personel, kasa ve rapor görebilirsiniz.',
    },
    {
      q: 'Verilerim güvende mi?',
      a: 'Verileriniz güvenli bulut altyapısında, şifreli bağlantı üzerinden saklanır. Rol bazlı yetkilendirme ve işlem kayıtlarıyla kimin neyi değiştirdiğini görebilirsiniz. KVKK onam süreçleri sisteme dahildir.',
    },
  ];

  constructor() {
    this.faqScript = this.document.createElement('script');
    this.faqScript.type = 'application/ld+json';
    this.faqScript.id = 'landing-faq-jsonld';
    this.faqScript.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      name: `${SITE_NAME} sık sorulan sorular`,
      mainEntity: this.faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
    this.document.getElementById('landing-faq-jsonld')?.remove();
    this.document.head.appendChild(this.faqScript);
  }

  ngOnDestroy(): void {
    this.faqScript.remove();
  }

  protected track(cta: CtaTarget, location: string): void {
    this.conversions.ctaClick(cta, location);
  }

  protected toggleFaq(index: number): void {
    this.openFaq.update((current) => (current === index ? null : index));
  }

  protected scrollTo(id: string, event?: Event): void {
    event?.preventDefault();
    this.menuOpen.set(false);
    this.document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  protected openPreview(item: LandingShot): void {
    this.preview.set(item);
  }

  protected closePreview(): void {
    this.preview.set(null);
  }
}
