import { SupportedLang } from '../../core/i18n/i18n.types';

/**
 * Every visible text of the public promo page, per language.
 * Arrays are matched by index with the icons and images in `landing.ts`,
 * so keep the same order and length in every language.
 * Rule: no price information on this page.
 */
export interface LandingContent {
  meta: { title: string; description: string; ogLocale: string; faqName: string };
  nav: {
    features: string;
    screens: string;
    how: string;
    faq: string;
    blog: string;
    sectionsAria: string;
    mobileAria: string;
    openMenu: string;
    homeAria: string;
  };
  login: string;
  register: string;
  hero: {
    pill: string;
    titleBefore: string;
    titleHighlight: string;
    titleAfter: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    checksAria: string;
    checks: readonly [string, string, string];
    heroAlt: string;
    mobileAlt: string;
    zoomHero: string;
    zoomMobile: string;
    floatA: string;
    floatB: string;
    floatBValue: string;
  };
  highlightsAria: string;
  highlights: readonly { value: string; label: string }[];
  audiencesAria: string;
  audiencesTitle: string;
  audiences: readonly string[];
  screens: { eyebrow: string; title: string; text: string; zoom: string };
  showcases: readonly {
    eyebrow: string;
    title: string;
    text: string;
    points: readonly string[];
    alt: string;
  }[];
  features: {
    eyebrow: string;
    title: string;
    text: string;
    items: readonly { title: string; text: string }[];
  };
  steps: {
    eyebrow: string;
    title: string;
    items: readonly { title: string; text: string }[];
    cta: string;
  };
  faq: { eyebrow: string; title: string; items: readonly { q: string; a: string }[] };
  cta: { title: string; text: string };
  footer: {
    tagline: string;
    linksAria: string;
    product: string;
    portal: string;
    account: string;
    legal: string;
    terms: string;
    privacy: string;
    cookies: string;
    rights: string;
  };
  close: string;
}

const tr: LandingContent = {
  meta: {
    title: 'OdivonPro Beauty | Güzellik Merkezi Yönetim Yazılımı',
    description:
      'Güzellik, spa, lazer ve tırnak stüdyoları için randevu takvimi, online randevu linki, AI WhatsApp randevu asistanı, müşteri CRM, paket-seans, kasa ve stok yönetimi tek panelde.',
    ogLocale: 'tr_TR',
    faqName: 'OdivonPro Beauty sık sorulan sorular',
  },
  nav: {
    features: 'Özellikler',
    screens: 'Ekranlar',
    how: 'Nasıl çalışır',
    faq: 'SSS',
    blog: 'Blog',
    sectionsAria: 'Sayfa bölümleri',
    mobileAria: 'Mobil menü',
    openMenu: 'Menüyü aç',
    homeAria: 'OdivonPro Beauty ana sayfa',
  },
  login: 'Giriş Yap',
  register: 'Üye Ol',
  hero: {
    pill: 'Güzellik merkezleri için yeni nesil yönetim',
    titleBefore: 'Güzellik merkezinizi ',
    titleHighlight: 'tek panelden',
    titleAfter: ' yönetin.',
    lead: 'Randevu takvimi, online randevu linki, AI randevu asistanı, müşteri CRM, paket-seans, kasa ve stok takibi. OdivonPro Beauty ile merkezinizin tüm akışı tek ekranda, her cihazda.',
    ctaPrimary: 'Hemen üye olun',
    ctaSecondary: 'Ekranları inceleyin',
    checksAria: 'Öne çıkanlar',
    checks: ['Kurulum gerektirmez', 'Kredi kartı gerekmez', 'Türkçe destek'],
    heroAlt:
      'OdivonPro Beauty genel bakış paneli: günün randevuları, ciro eğilimi ve canlı doluluk göstergesi',
    mobileAlt: 'Müşterinin telefondan online randevu aldığı sayfa',
    zoomHero: 'Genel bakış ekranını büyüt',
    zoomMobile: 'Telefondan online randevu ekranını büyüt',
    floatA: 'Yeni online randevu',
    floatB: 'AI asistan',
    floatBValue: 'WhatsApp’tan randevu oluşturdu',
  },
  highlightsAria: 'Platform özeti',
  highlights: [
    { value: '7/24', label: 'Online randevu' },
    { value: 'AI', label: 'WhatsApp randevu asistanı' },
    { value: 'Çoklu', label: 'Şube yönetimi' },
    { value: 'KVKK', label: 'Uyumlu onam akışı' },
  ],
  audiencesAria: 'Kimler için',
  audiencesTitle: 'Her ölçekte güzellik işletmesi için tasarlandı',
  audiences: [
    'Güzellik merkezleri',
    'Lazer epilasyon',
    'Cilt bakım klinikleri',
    'Tırnak stüdyoları',
    'Spa ve wellness',
    'Kaş ve kirpik stüdyoları',
  ],
  screens: {
    eyebrow: 'Uygulamadan gerçek ekranlar',
    title: 'Merkezinizin günlük akışı, olduğu gibi',
    text: 'Aşağıdaki görüntüler OdivonPro Beauty panelinden örnek verilerle alındı. Görüntüye tıklayarak büyütebilirsiniz.',
    zoom: 'ekranını büyüt',
  },
  showcases: [
    {
      eyebrow: 'Akıllı randevu takvimi',
      title: 'Uzman, oda ve cihazı tek takvimde planlayın',
      text: 'Haftalık, günlük ve aylık görünümle tüm randevularınızı renkli durumlarla izleyin. Çakışmaları sistem sizin yerinize yakalar.',
      points: [
        'Boş saate tıklayarak hızlı randevu',
        'Uzman, oda ve cihaz çakışma kontrolü',
        'Onaylı, bekleyen ve tamamlanan randevu sayaçları',
      ],
      alt: 'Haftalık randevu takvimi: uzman ve hizmet bazlı randevular',
    },
    {
      eyebrow: 'Randevu linki',
      title: 'Müşterileriniz siz uyurken bile randevu alsın',
      text: 'Size özel randevu linkini Instagram profilinize, WhatsApp’a ve Google işletme sayfanıza ekleyin. Müşteri hizmeti, uzmanı ve boş saati seçer; randevu takviminize düşer.',
      points: [
        'Üyelik ve uygulama gerektirmez',
        'Uzmana özel linkler',
        'Çalışma saatlerine ve izinlere göre gerçek boş saatler',
      ],
      alt: 'Müşterinin hizmet, uzman, gün ve saat seçtiği online randevu sayfası',
    },
    {
      eyebrow: 'AI randevu asistanı',
      title: 'Mesajlara yapay zekâ yanıt versin, randevuyu da o oluştursun',
      text: 'Asistan hizmetlerinizi ve boş saatlerinizi bilir. Randevu sayfanızda ve WhatsApp hattınızda müşterilerinizle doğal bir dille konuşur, uygun saati bulur ve randevuyu takvime işler.',
      points: [
        'WhatsApp Business ile entegre',
        'Salonunuza özel talimatlar ve kampanyalar',
        'Aylık mesaj ve randevu istatistikleri',
      ],
      alt: 'AI randevu asistanı: deneme sohbeti ve oluşturulan randevu',
    },
    {
      eyebrow: 'Müşteri CRM',
      title: 'Her müşterinizi tanıyın, tekrar gelmesini sağlayın',
      text: 'İletişim bilgileri, segment, sağlık beyanı, cilt tipi, paket ve seans geçmişi tek profilde. VIP müşterilerinizi ve kaybetmek üzere olduklarınızı bir bakışta görün.',
      points: [
        'Sağlık beyanı ve dijital onam formları',
        'Cüzdan bakiyesi ve taksit takibi',
        'Segment ve etiketlerle hedefli kampanya',
      ],
      alt: 'Müşteri CRM listesi: segment, iletişim ve durum bilgileri',
    },
    {
      eyebrow: 'Rapor merkezi',
      title: 'İşletmenizin nabzını gerçek verilerle tutun',
      text: 'Ciro, seans doluluğu, uzman performansı, ön görüşmeden satışa dönüşüm ve kasa hareketleri hazır raporlarla önünüzde. Tek tıkla Excel’e aktarın.',
      points: [
        'Ödeme yöntemi ve hizmet grubu kırılımları',
        'Uzman ve personel performansı',
        'Excel / CSV dışa aktarma',
      ],
      alt: 'Rapor merkezi: ciro, seans doluluğu ve ödeme yöntemi dağılımı',
    },
  ],
  features: {
    eyebrow: 'Tüm özellikler',
    title: 'İhtiyacınız olan her şey tek yerde',
    text: 'Ayrı ayrı defterler, tablolar ve uygulamalar yerine tek, sade bir panel.',
    items: [
      {
        title: 'Paket ve seans takibi',
        text: 'Satılan paketleri, kalan seansları ve bitiş tarihlerini otomatik izleyin.',
      },
      {
        title: 'Personel ve vardiya',
        text: 'Vardiyalar, izinler, prim ve komisyon hesapları tek yerde.',
      },
      {
        title: 'Kasa ve tahsilat',
        text: 'Nakit, kart ve havale tahsilatları, faturalar ve giderler.',
      },
      {
        title: 'Stok ve satın alma',
        text: 'Ürün stokları, kritik seviye uyarıları ve tedarikçi siparişleri.',
      },
      {
        title: 'Kampanyalar',
        text: 'Müşteri segmentlerinize özel kampanyalar tanımlayın ve takip edin.',
      },
      {
        title: 'Sağlık beyanı ve onam',
        text: 'KVKK ve uygulama onamlarını dijital olarak alın ve saklayın.',
      },
      {
        title: 'Bekleme listesi',
        text: 'Dolu saatlere talep toplayın, iptal olunca hemen değerlendirin.',
      },
      {
        title: 'Tırnak stüdyosu',
        text: 'Tasarım, renk kodu ve garanti takibi nail art uzmanları için.',
      },
      {
        title: 'Rol ve yetkiler',
        text: 'Resepsiyon, uzman, kasiyer ve yönetici için ayrı yetkiler.',
      },
      {
        title: 'Çoklu şube',
        text: 'Tüm şubelerinizi tek hesaptan yönetin, şube bazlı raporlayın.',
      },
      {
        title: 'Her cihazda',
        text: 'Bilgisayar, tablet ve telefonda çalışır; kurulum gerektirmez.',
      },
      {
        title: 'Müşteri portalı',
        text: 'Müşterileriniz randevularını ve kalan seanslarını kendisi görür.',
      },
    ],
  },
  steps: {
    eyebrow: 'Nasıl çalışır',
    title: 'Üç adımda kullanmaya başlayın',
    items: [
      { title: 'Üye olun', text: 'E-posta adresinizle birkaç dakikada hesabınızı oluşturun.' },
      {
        title: 'Kurulum sihirbazı',
        text: 'Hizmetlerinizi, uzmanlarınızı ve çalışma saatlerinizi hazır şablonlarla ekleyin.',
      },
      {
        title: 'Randevu almaya başlayın',
        text: 'Randevu linkinizi paylaşın, takviminiz dolmaya başlasın.',
      },
    ],
    cta: 'Hesabınızı oluşturun',
  },
  faq: {
    eyebrow: 'Sık sorulan sorular',
    title: 'Merak ettikleriniz',
    items: [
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
    ],
  },
  cta: {
    title: 'Merkezinizi bugün dijitale taşıyın',
    text: 'Birkaç dakikada üye olun, kurulum sihirbazıyla hizmetlerinizi ekleyin ve randevu almaya başlayın.',
  },
  footer: {
    tagline: 'Güzellik, spa ve wellness merkezleri için bulut yönetim yazılımı.',
    linksAria: 'Alt bağlantılar',
    product: 'Ürün',
    portal: 'Müşteri portalı',
    account: 'Hesap',
    legal: 'Yasal',
    terms: 'Kullanım Şartları',
    privacy: 'Gizlilik ve KVKK',
    cookies: 'Çerez Politikası',
    rights: 'Tüm hakları saklıdır.',
  },
  close: 'Kapat',
};

const en: LandingContent = {
  meta: {
    title: 'OdivonPro Beauty | Beauty Salon Management Software',
    description:
      'Appointment calendar, online booking link, AI WhatsApp booking assistant, client CRM, packages and sessions, cash desk and inventory in one panel for beauty, spa, laser and nail studios.',
    ogLocale: 'en_US',
    faqName: 'OdivonPro Beauty frequently asked questions',
  },
  nav: {
    features: 'Features',
    screens: 'Screens',
    how: 'How it works',
    faq: 'FAQ',
    blog: 'Blog',
    sectionsAria: 'Page sections',
    mobileAria: 'Mobile menu',
    openMenu: 'Open menu',
    homeAria: 'OdivonPro Beauty home page',
  },
  login: 'Sign in',
  register: 'Sign up',
  hero: {
    pill: 'Next-generation management for beauty centers',
    titleBefore: 'Run your beauty center ',
    titleHighlight: 'from a single panel',
    titleAfter: '.',
    lead: 'Appointment calendar, online booking link, AI booking assistant, client CRM, packages and sessions, cash desk and inventory. With OdivonPro Beauty your whole center runs on one screen, on every device.',
    ctaPrimary: 'Sign up now',
    ctaSecondary: 'Explore the screens',
    checksAria: 'Highlights',
    checks: ['No installation needed', 'No credit card required', 'Works on every device'],
    heroAlt:
      'OdivonPro Beauty overview panel: today’s appointments, revenue trend and live occupancy',
    mobileAlt: 'Online booking page as a client sees it on a phone',
    zoomHero: 'Enlarge the overview screen',
    zoomMobile: 'Enlarge the mobile booking screen',
    floatA: 'New online booking',
    floatB: 'AI assistant',
    floatBValue: 'Booked an appointment via WhatsApp',
  },
  highlightsAria: 'Platform summary',
  highlights: [
    { value: '24/7', label: 'Online booking' },
    { value: 'AI', label: 'WhatsApp booking assistant' },
    { value: 'Multi', label: 'Branch management' },
    { value: 'Digital', label: 'Consent and health forms' },
  ],
  audiencesAria: 'Who it is for',
  audiencesTitle: 'Built for beauty businesses of every size',
  audiences: [
    'Beauty centers',
    'Laser hair removal',
    'Skin care clinics',
    'Nail studios',
    'Spa and wellness',
    'Brow and lash studios',
  ],
  screens: {
    eyebrow: 'Real screens from the app',
    title: 'Your center’s daily flow, exactly as it is',
    text: 'The images below were taken from the OdivonPro Beauty panel with sample data. Click an image to enlarge it.',
    zoom: 'enlarge screen',
  },
  showcases: [
    {
      eyebrow: 'Smart appointment calendar',
      title: 'Plan specialists, rooms and devices in one calendar',
      text: 'Follow every appointment with color-coded statuses in weekly, daily and monthly views. The system catches conflicts for you.',
      points: [
        'Quick booking by clicking a free slot',
        'Specialist, room and device conflict checks',
        'Confirmed, pending and completed counters',
      ],
      alt: 'Weekly appointment calendar by specialist and service',
    },
    {
      eyebrow: 'Booking link',
      title: 'Let clients book even while you sleep',
      text: 'Add your personal booking link to your Instagram profile, WhatsApp and Google Business page. The client picks the service, specialist and a free time, and the appointment lands in your calendar.',
      points: [
        'No sign-up or app needed',
        'Links for each specialist',
        'Real free slots based on working hours and time off',
      ],
      alt: 'Online booking page where the client picks service, specialist, day and time',
    },
    {
      eyebrow: 'AI booking assistant',
      title: 'Let AI answer messages and create the appointment',
      text: 'The assistant knows your services and free slots. It talks naturally with your clients on your booking page and WhatsApp line, finds a suitable time and puts the appointment in your calendar.',
      points: [
        'Integrated with WhatsApp Business',
        'Instructions and campaigns tailored to your salon',
        'Monthly message and booking statistics',
      ],
      alt: 'AI booking assistant: test chat and the appointment it created',
    },
    {
      eyebrow: 'Client CRM',
      title: 'Know every client and bring them back',
      text: 'Contact details, segment, health declaration, skin type, package and session history in one profile. Spot your VIP clients and the ones you are about to lose at a glance.',
      points: [
        'Health declarations and digital consent forms',
        'Wallet balance and installment tracking',
        'Targeted campaigns with segments and tags',
      ],
      alt: 'Client CRM list with segment, contact and status',
    },
    {
      eyebrow: 'Report center',
      title: 'Keep a finger on your business’s pulse with real data',
      text: 'Revenue, session occupancy, specialist performance, consultation-to-sale conversion and cash movements in ready-made reports. Export to Excel in one click.',
      points: [
        'Breakdowns by payment method and service group',
        'Specialist and staff performance',
        'Excel / CSV export',
      ],
      alt: 'Report center: revenue, session occupancy and payment method breakdown',
    },
  ],
  features: {
    eyebrow: 'All features',
    title: 'Everything you need in one place',
    text: 'One simple panel instead of separate notebooks, spreadsheets and apps.',
    items: [
      {
        title: 'Packages and sessions',
        text: 'Automatically track sold packages, remaining sessions and expiry dates.',
      },
      {
        title: 'Staff and shifts',
        text: 'Shifts, time off, bonuses and commissions in one place.',
      },
      {
        title: 'Cash desk and payments',
        text: 'Cash, card and transfer payments, invoices and expenses.',
      },
      {
        title: 'Inventory and purchasing',
        text: 'Product stock, low-stock alerts and supplier orders.',
      },
      { title: 'Campaigns', text: 'Create and track campaigns for your client segments.' },
      {
        title: 'Health forms and consent',
        text: 'Collect and store privacy and treatment consents digitally.',
      },
      {
        title: 'Waitlist',
        text: 'Collect requests for full slots and fill cancellations right away.',
      },
      { title: 'Nail studio', text: 'Design, color code and warranty tracking for nail artists.' },
      {
        title: 'Roles and permissions',
        text: 'Separate permissions for reception, specialists, cashiers and managers.',
      },
      {
        title: 'Multiple branches',
        text: 'Manage all branches from one account with per-branch reports.',
      },
      {
        title: 'On every device',
        text: 'Works on computer, tablet and phone with nothing to install.',
      },
      {
        title: 'Client portal',
        text: 'Clients see their own appointments and remaining sessions.',
      },
    ],
  },
  steps: {
    eyebrow: 'How it works',
    title: 'Get started in three steps',
    items: [
      { title: 'Sign up', text: 'Create your account with your email in a few minutes.' },
      {
        title: 'Setup wizard',
        text: 'Add your services, specialists and working hours with ready-made templates.',
      },
      {
        title: 'Start taking bookings',
        text: 'Share your booking link and watch your calendar fill up.',
      },
    ],
    cta: 'Create your account',
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'What people ask',
    items: [
      {
        q: 'What is OdivonPro Beauty?',
        a: 'It is cloud-based management software built for beauty, spa, laser and nail studios. It brings appointments, clients, packages and sessions, staff, cash desk, inventory and reporting together in one panel.',
      },
      {
        q: 'Do I need to install a program on my computer?',
        a: 'No. OdivonPro Beauty runs in the browser; you can sign in from a computer, tablet or phone. You can also add it to your home screen as an app.',
      },
      {
        q: 'How do my clients book online?',
        a: 'You get a personal booking link. Your client opens it and picks the service, specialist, day and time. No sign-up or app download is needed; the appointment lands in your calendar.',
      },
      {
        q: 'What does the AI booking assistant do?',
        a: 'The AI assistant knows your services and free slots. It answers your clients on your booking page and WhatsApp line, finds a suitable time and creates the appointment.',
      },
      {
        q: 'I have more than one branch. Can I manage them all?',
        a: 'Yes. You can manage all branches from one account and see calendar, staff, cash desk and reports per branch.',
      },
      {
        q: 'Is my data safe?',
        a: 'Your data is stored on secure cloud infrastructure over encrypted connections. Role-based permissions and audit logs show who changed what. Consent workflows are built in.',
      },
    ],
  },
  cta: {
    title: 'Take your center digital today',
    text: 'Sign up in a few minutes, add your services with the setup wizard and start taking bookings.',
  },
  footer: {
    tagline: 'Cloud management software for beauty, spa and wellness centers.',
    linksAria: 'Footer links',
    product: 'Product',
    portal: 'Client portal',
    account: 'Account',
    legal: 'Legal',
    terms: 'Terms of Use',
    privacy: 'Privacy',
    cookies: 'Cookie Policy',
    rights: 'All rights reserved.',
  },
  close: 'Close',
};

const de: LandingContent = {
  meta: {
    title: 'OdivonPro Beauty | Software für Kosmetikstudios',
    description:
      'Terminkalender, Online-Buchungslink, KI-Terminassistent für WhatsApp, Kunden-CRM, Pakete und Sitzungen, Kasse und Lager in einem Panel für Kosmetik-, Spa-, Laser- und Nagelstudios.',
    ogLocale: 'de_DE',
    faqName: 'OdivonPro Beauty häufig gestellte Fragen',
  },
  nav: {
    features: 'Funktionen',
    screens: 'Ansichten',
    how: 'So funktioniert’s',
    faq: 'FAQ',
    blog: 'Blog',
    sectionsAria: 'Seitenbereiche',
    mobileAria: 'Mobiles Menü',
    openMenu: 'Menü öffnen',
    homeAria: 'OdivonPro Beauty Startseite',
  },
  login: 'Anmelden',
  register: 'Registrieren',
  hero: {
    pill: 'Verwaltung der neuen Generation für Kosmetikstudios',
    titleBefore: 'Führen Sie Ihr Studio ',
    titleHighlight: 'über ein einziges Panel',
    titleAfter: '.',
    lead: 'Terminkalender, Online-Buchungslink, KI-Terminassistent, Kunden-CRM, Pakete und Sitzungen, Kasse und Lager. Mit OdivonPro Beauty läuft Ihr ganzes Studio auf einem Bildschirm, auf jedem Gerät.',
    ctaPrimary: 'Jetzt registrieren',
    ctaSecondary: 'Ansichten entdecken',
    checksAria: 'Vorteile',
    checks: ['Keine Installation nötig', 'Keine Kreditkarte nötig', 'Läuft auf jedem Gerät'],
    heroAlt: 'OdivonPro Beauty Übersicht: heutige Termine, Umsatztrend und Live-Auslastung',
    mobileAlt: 'Online-Buchungsseite auf dem Smartphone einer Kundin',
    zoomHero: 'Übersicht vergrößern',
    zoomMobile: 'Mobile Buchungsansicht vergrößern',
    floatA: 'Neue Online-Buchung',
    floatB: 'KI-Assistent',
    floatBValue: 'Termin über WhatsApp gebucht',
  },
  highlightsAria: 'Plattform im Überblick',
  highlights: [
    { value: '24/7', label: 'Online-Buchung' },
    { value: 'KI', label: 'WhatsApp-Terminassistent' },
    { value: 'Mehrere', label: 'Filialen verwalten' },
    { value: 'Digital', label: 'Einwilligungs- und Gesundheitsformulare' },
  ],
  audiencesAria: 'Für wen',
  audiencesTitle: 'Für Beauty-Betriebe jeder Größe entwickelt',
  audiences: [
    'Kosmetikstudios',
    'Laser-Haarentfernung',
    'Hautpflegekliniken',
    'Nagelstudios',
    'Spa und Wellness',
    'Brow- und Lash-Studios',
  ],
  screens: {
    eyebrow: 'Echte Ansichten aus der App',
    title: 'Der Alltag Ihres Studios, so wie er ist',
    text: 'Die folgenden Bilder stammen aus dem OdivonPro Beauty Panel mit Beispieldaten. Klicken Sie auf ein Bild, um es zu vergrößern.',
    zoom: 'Ansicht vergrößern',
  },
  showcases: [
    {
      eyebrow: 'Intelligenter Terminkalender',
      title: 'Fachkräfte, Räume und Geräte in einem Kalender planen',
      text: 'Behalten Sie alle Termine mit farbigen Status in Wochen-, Tages- und Monatsansicht im Blick. Überschneidungen erkennt das System für Sie.',
      points: [
        'Schnell buchen per Klick auf eine freie Zeit',
        'Konfliktprüfung für Fachkraft, Raum und Gerät',
        'Zähler für bestätigte, offene und erledigte Termine',
      ],
      alt: 'Wöchentlicher Terminkalender nach Fachkraft und Leistung',
    },
    {
      eyebrow: 'Buchungslink',
      title: 'Kundinnen buchen, sogar während Sie schlafen',
      text: 'Fügen Sie Ihren persönlichen Buchungslink in Ihr Instagram-Profil, WhatsApp und Ihr Google-Unternehmensprofil ein. Die Kundin wählt Leistung, Fachkraft und freie Zeit, und der Termin landet in Ihrem Kalender.',
      points: [
        'Ohne Registrierung und ohne App',
        'Eigene Links pro Fachkraft',
        'Echte freie Zeiten nach Arbeitszeiten und Urlaub',
      ],
      alt: 'Online-Buchungsseite mit Auswahl von Leistung, Fachkraft, Tag und Uhrzeit',
    },
    {
      eyebrow: 'KI-Terminassistent',
      title: 'Die KI beantwortet Nachrichten und legt den Termin an',
      text: 'Der Assistent kennt Ihre Leistungen und freien Zeiten. Er spricht auf Ihrer Buchungsseite und Ihrer WhatsApp-Nummer natürlich mit Ihren Kundinnen, findet eine passende Zeit und trägt den Termin ein.',
      points: [
        'Mit WhatsApp Business verbunden',
        'Eigene Anweisungen und Aktionen für Ihr Studio',
        'Monatliche Nachrichten- und Buchungsstatistik',
      ],
      alt: 'KI-Terminassistent: Testchat und angelegter Termin',
    },
    {
      eyebrow: 'Kunden-CRM',
      title: 'Jede Kundin kennen und wiederkommen lassen',
      text: 'Kontaktdaten, Segment, Gesundheitserklärung, Hauttyp, Paket- und Sitzungsverlauf in einem Profil. VIP-Kundinnen und abwanderungsgefährdete Kundinnen auf einen Blick.',
      points: [
        'Gesundheitserklärungen und digitale Einwilligungen',
        'Guthaben und Ratenzahlungen verfolgen',
        'Gezielte Aktionen mit Segmenten und Tags',
      ],
      alt: 'Kunden-CRM-Liste mit Segment, Kontakt und Status',
    },
    {
      eyebrow: 'Berichtszentrale',
      title: 'Den Puls Ihres Studios mit echten Zahlen fühlen',
      text: 'Umsatz, Sitzungsauslastung, Leistung der Fachkräfte, Umwandlung von Beratung zu Verkauf und Kassenbewegungen in fertigen Berichten. Mit einem Klick nach Excel exportieren.',
      points: [
        'Aufteilung nach Zahlungsart und Leistungsgruppe',
        'Leistung von Fachkräften und Personal',
        'Export nach Excel / CSV',
      ],
      alt: 'Berichtszentrale: Umsatz, Sitzungsauslastung und Zahlungsarten',
    },
  ],
  features: {
    eyebrow: 'Alle Funktionen',
    title: 'Alles, was Sie brauchen, an einem Ort',
    text: 'Ein einfaches Panel statt getrennter Hefte, Tabellen und Apps.',
    items: [
      {
        title: 'Pakete und Sitzungen',
        text: 'Verkaufte Pakete, Restsitzungen und Ablaufdaten automatisch verfolgen.',
      },
      {
        title: 'Personal und Schichten',
        text: 'Schichten, Urlaub, Prämien und Provisionen an einem Ort.',
      },
      {
        title: 'Kasse und Zahlungen',
        text: 'Bar-, Karten- und Überweisungszahlungen, Rechnungen und Ausgaben.',
      },
      {
        title: 'Lager und Einkauf',
        text: 'Produktbestand, Mindestbestandswarnungen und Lieferantenbestellungen.',
      },
      { title: 'Aktionen', text: 'Aktionen für Ihre Kundensegmente anlegen und verfolgen.' },
      {
        title: 'Gesundheit und Einwilligung',
        text: 'Datenschutz- und Behandlungseinwilligungen digital einholen und speichern.',
      },
      { title: 'Warteliste', text: 'Anfragen für volle Zeiten sammeln und Absagen sofort nutzen.' },
      { title: 'Nagelstudio', text: 'Design, Farbcode und Garantieverfolgung für Nail Artists.' },
      {
        title: 'Rollen und Rechte',
        text: 'Eigene Rechte für Empfang, Fachkräfte, Kasse und Leitung.',
      },
      {
        title: 'Mehrere Filialen',
        text: 'Alle Filialen aus einem Konto verwalten, Berichte je Filiale.',
      },
      {
        title: 'Auf jedem Gerät',
        text: 'Läuft auf Computer, Tablet und Smartphone ohne Installation.',
      },
      { title: 'Kundenportal', text: 'Kundinnen sehen ihre Termine und Restsitzungen selbst.' },
    ],
  },
  steps: {
    eyebrow: 'So funktioniert’s',
    title: 'In drei Schritten starten',
    items: [
      {
        title: 'Registrieren',
        text: 'Erstellen Sie Ihr Konto mit Ihrer E-Mail in wenigen Minuten.',
      },
      {
        title: 'Einrichtungsassistent',
        text: 'Leistungen, Fachkräfte und Arbeitszeiten mit fertigen Vorlagen anlegen.',
      },
      {
        title: 'Buchungen erhalten',
        text: 'Teilen Sie Ihren Buchungslink und Ihr Kalender füllt sich.',
      },
    ],
    cta: 'Konto erstellen',
  },
  faq: {
    eyebrow: 'Häufig gestellte Fragen',
    title: 'Was Sie wissen möchten',
    items: [
      {
        q: 'Was ist OdivonPro Beauty?',
        a: 'Eine cloudbasierte Verwaltungssoftware für Kosmetik-, Spa-, Laser- und Nagelstudios. Sie vereint Termine, Kunden, Pakete und Sitzungen, Personal, Kasse, Lager und Berichte in einem Panel.',
      },
      {
        q: 'Muss ich ein Programm auf meinem Computer installieren?',
        a: 'Nein. OdivonPro Beauty läuft im Browser; Sie melden sich am Computer, Tablet oder Smartphone an. Auf Wunsch fügen Sie es als App zum Startbildschirm hinzu.',
      },
      {
        q: 'Wie buchen meine Kundinnen online?',
        a: 'Sie erhalten einen persönlichen Buchungslink. Ihre Kundin öffnet ihn und wählt Leistung, Fachkraft, Tag und Uhrzeit. Keine Registrierung und kein App-Download nötig; der Termin landet in Ihrem Kalender.',
      },
      {
        q: 'Was macht der KI-Terminassistent?',
        a: 'Der KI-Assistent kennt Ihre Leistungen und freien Zeiten. Er antwortet Ihren Kundinnen auf Ihrer Buchungsseite und über WhatsApp, findet eine passende Zeit und legt den Termin an.',
      },
      {
        q: 'Ich habe mehrere Filialen. Kann ich alle verwalten?',
        a: 'Ja. Sie verwalten alle Filialen aus einem Konto und sehen Kalender, Personal, Kasse und Berichte je Filiale.',
      },
      {
        q: 'Sind meine Daten sicher?',
        a: 'Ihre Daten liegen in einer sicheren Cloud-Infrastruktur und werden verschlüsselt übertragen. Rollenbasierte Rechte und Protokolle zeigen, wer was geändert hat. Einwilligungsabläufe sind integriert.',
      },
    ],
  },
  cta: {
    title: 'Bringen Sie Ihr Studio noch heute ins Digitale',
    text: 'In wenigen Minuten registrieren, Leistungen mit dem Assistenten anlegen und Buchungen erhalten.',
  },
  footer: {
    tagline: 'Cloud-Verwaltungssoftware für Kosmetik-, Spa- und Wellnessbetriebe.',
    linksAria: 'Fußzeilen-Links',
    product: 'Produkt',
    portal: 'Kundenportal',
    account: 'Konto',
    legal: 'Rechtliches',
    terms: 'Nutzungsbedingungen',
    privacy: 'Datenschutz',
    cookies: 'Cookie-Richtlinie',
    rights: 'Alle Rechte vorbehalten.',
  },
  close: 'Schließen',
};

const fr: LandingContent = {
  meta: {
    title: 'OdivonPro Beauty | Logiciel de gestion pour instituts de beauté',
    description:
      'Agenda des rendez-vous, lien de réservation en ligne, assistant IA sur WhatsApp, CRM clients, forfaits et séances, caisse et stock dans un seul panneau pour instituts, spas, centres laser et ongleries.',
    ogLocale: 'fr_FR',
    faqName: 'OdivonPro Beauty questions fréquentes',
  },
  nav: {
    features: 'Fonctionnalités',
    screens: 'Écrans',
    how: 'Comment ça marche',
    faq: 'FAQ',
    blog: 'Blog',
    sectionsAria: 'Sections de la page',
    mobileAria: 'Menu mobile',
    openMenu: 'Ouvrir le menu',
    homeAria: 'Accueil OdivonPro Beauty',
  },
  login: 'Connexion',
  register: 'S’inscrire',
  hero: {
    pill: 'La gestion nouvelle génération pour les instituts de beauté',
    titleBefore: 'Gérez votre institut ',
    titleHighlight: 'depuis un seul panneau',
    titleAfter: '.',
    lead: 'Agenda, lien de réservation en ligne, assistant de réservation IA, CRM clients, forfaits et séances, caisse et stock. Avec OdivonPro Beauty, tout votre institut tient sur un écran, sur tous vos appareils.',
    ctaPrimary: 'Inscrivez-vous',
    ctaSecondary: 'Découvrir les écrans',
    checksAria: 'Points forts',
    checks: ['Aucune installation', 'Sans carte bancaire', 'Sur tous les appareils'],
    heroAlt:
      'Tableau de bord OdivonPro Beauty : rendez-vous du jour, évolution du chiffre d’affaires et occupation en direct',
    mobileAlt: 'Page de réservation en ligne vue sur le téléphone d’une cliente',
    zoomHero: 'Agrandir le tableau de bord',
    zoomMobile: 'Agrandir l’écran de réservation mobile',
    floatA: 'Nouvelle réservation en ligne',
    floatB: 'Assistant IA',
    floatBValue: 'Rendez-vous pris via WhatsApp',
  },
  highlightsAria: 'Résumé de la plateforme',
  highlights: [
    { value: '24h/24', label: 'Réservation en ligne' },
    { value: 'IA', label: 'Assistant de réservation WhatsApp' },
    { value: 'Multi', label: 'Gestion de plusieurs sites' },
    { value: 'Numérique', label: 'Consentements et fiches santé' },
  ],
  audiencesAria: 'Pour qui',
  audiencesTitle: 'Conçu pour les entreprises de beauté de toutes tailles',
  audiences: [
    'Instituts de beauté',
    'Épilation laser',
    'Cliniques de soins de la peau',
    'Onglerie',
    'Spa et bien-être',
    'Studios sourcils et cils',
  ],
  screens: {
    eyebrow: 'De vrais écrans de l’application',
    title: 'Le quotidien de votre institut, tel qu’il est',
    text: 'Les images ci-dessous proviennent du panneau OdivonPro Beauty avec des données d’exemple. Cliquez sur une image pour l’agrandir.',
    zoom: 'agrandir l’écran',
  },
  showcases: [
    {
      eyebrow: 'Agenda intelligent',
      title: 'Planifiez praticiennes, cabines et appareils dans un seul agenda',
      text: 'Suivez tous vos rendez-vous avec des statuts colorés en vue semaine, jour et mois. Le système détecte les conflits pour vous.',
      points: [
        'Réservation rapide d’un clic sur un créneau libre',
        'Contrôle des conflits praticienne, cabine et appareil',
        'Compteurs des rendez-vous confirmés, en attente et terminés',
      ],
      alt: 'Agenda hebdomadaire par praticienne et prestation',
    },
    {
      eyebrow: 'Lien de réservation',
      title: 'Vos clientes réservent même pendant que vous dormez',
      text: 'Ajoutez votre lien de réservation à votre profil Instagram, à WhatsApp et à votre fiche Google. La cliente choisit la prestation, la praticienne et un créneau libre ; le rendez-vous arrive dans votre agenda.',
      points: [
        'Sans inscription ni application',
        'Un lien par praticienne',
        'Vrais créneaux libres selon les horaires et congés',
      ],
      alt: 'Page de réservation en ligne : choix de la prestation, de la praticienne, du jour et de l’heure',
    },
    {
      eyebrow: 'Assistant de réservation IA',
      title: 'L’IA répond aux messages et crée le rendez-vous',
      text: 'L’assistant connaît vos prestations et vos créneaux libres. Il discute naturellement avec vos clientes sur votre page de réservation et sur WhatsApp, trouve l’horaire idéal et inscrit le rendez-vous.',
      points: [
        'Intégré à WhatsApp Business',
        'Consignes et promotions propres à votre salon',
        'Statistiques mensuelles des messages et réservations',
      ],
      alt: 'Assistant de réservation IA : conversation de test et rendez-vous créé',
    },
    {
      eyebrow: 'CRM clients',
      title: 'Connaissez chaque cliente et faites-la revenir',
      text: 'Coordonnées, segment, déclaration de santé, type de peau, historique des forfaits et séances dans un seul profil. Repérez d’un coup d’œil vos clientes VIP et celles que vous risquez de perdre.',
      points: [
        'Déclarations de santé et consentements numériques',
        'Suivi du solde et des paiements échelonnés',
        'Promotions ciblées par segments et étiquettes',
      ],
      alt: 'Liste du CRM clients avec segment, contact et statut',
    },
    {
      eyebrow: 'Centre de rapports',
      title: 'Prenez le pouls de votre activité avec des données réelles',
      text: 'Chiffre d’affaires, occupation des séances, performance des praticiennes, conversion des consultations en ventes et mouvements de caisse dans des rapports prêts à l’emploi. Export Excel en un clic.',
      points: [
        'Répartition par moyen de paiement et groupe de prestations',
        'Performance des praticiennes et du personnel',
        'Export Excel / CSV',
      ],
      alt: 'Centre de rapports : chiffre d’affaires, occupation et moyens de paiement',
    },
  ],
  features: {
    eyebrow: 'Toutes les fonctionnalités',
    title: 'Tout ce qu’il vous faut au même endroit',
    text: 'Un panneau simple au lieu de cahiers, tableurs et applications séparés.',
    items: [
      {
        title: 'Forfaits et séances',
        text: 'Suivez automatiquement les forfaits vendus, les séances restantes et les dates d’expiration.',
      },
      {
        title: 'Personnel et plannings',
        text: 'Plannings, congés, primes et commissions au même endroit.',
      },
      {
        title: 'Caisse et encaissements',
        text: 'Espèces, carte et virement, factures et dépenses.',
      },
      {
        title: 'Stock et achats',
        text: 'Stock produits, alertes de seuil et commandes fournisseurs.',
      },
      {
        title: 'Promotions',
        text: 'Créez et suivez des promotions pour vos segments de clientèle.',
      },
      {
        title: 'Santé et consentement',
        text: 'Recueillez et conservez les consentements de façon numérique.',
      },
      {
        title: 'Liste d’attente',
        text: 'Recueillez les demandes sur les créneaux pleins et comblez les annulations.',
      },
      {
        title: 'Onglerie',
        text: 'Suivi des designs, codes couleur et garanties pour les prothésistes ongulaires.',
      },
      {
        title: 'Rôles et droits',
        text: 'Droits distincts pour l’accueil, les praticiennes, la caisse et la direction.',
      },
      {
        title: 'Plusieurs sites',
        text: 'Gérez tous vos sites depuis un compte, avec des rapports par site.',
      },
      {
        title: 'Sur tous les appareils',
        text: 'Fonctionne sur ordinateur, tablette et téléphone, sans installation.',
      },
      {
        title: 'Portail client',
        text: 'Vos clientes consultent elles-mêmes leurs rendez-vous et séances restantes.',
      },
    ],
  },
  steps: {
    eyebrow: 'Comment ça marche',
    title: 'Démarrez en trois étapes',
    items: [
      {
        title: 'Inscrivez-vous',
        text: 'Créez votre compte avec votre e-mail en quelques minutes.',
      },
      {
        title: 'Assistant de configuration',
        text: 'Ajoutez prestations, praticiennes et horaires grâce à des modèles prêts à l’emploi.',
      },
      {
        title: 'Recevez des réservations',
        text: 'Partagez votre lien et regardez votre agenda se remplir.',
      },
    ],
    cta: 'Créer votre compte',
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Vos questions',
    items: [
      {
        q: 'Qu’est-ce qu’OdivonPro Beauty ?',
        a: 'Un logiciel de gestion dans le cloud conçu pour les instituts de beauté, spas, centres laser et onglerie. Il réunit rendez-vous, clientes, forfaits et séances, personnel, caisse, stock et rapports dans un seul panneau.',
      },
      {
        q: 'Dois-je installer un programme sur mon ordinateur ?',
        a: 'Non. OdivonPro Beauty fonctionne dans le navigateur ; connectez-vous depuis un ordinateur, une tablette ou un téléphone. Vous pouvez aussi l’ajouter à votre écran d’accueil comme une application.',
      },
      {
        q: 'Comment mes clientes réservent-elles en ligne ?',
        a: 'Vous recevez un lien de réservation personnel. Votre cliente l’ouvre et choisit la prestation, la praticienne, le jour et l’heure. Ni inscription ni application ; le rendez-vous arrive dans votre agenda.',
      },
      {
        q: 'Que fait l’assistant de réservation IA ?',
        a: 'L’assistant IA connaît vos prestations et vos créneaux libres. Il répond à vos clientes sur votre page de réservation et sur WhatsApp, trouve l’horaire idéal et crée le rendez-vous.',
      },
      {
        q: 'J’ai plusieurs sites. Puis-je tous les gérer ?',
        a: 'Oui. Vous gérez tous vos sites depuis un compte et consultez agenda, personnel, caisse et rapports par site.',
      },
      {
        q: 'Mes données sont-elles en sécurité ?',
        a: 'Vos données sont hébergées sur une infrastructure cloud sécurisée, avec des connexions chiffrées. Les droits par rôle et le journal des actions montrent qui a modifié quoi. Les processus de consentement sont intégrés.',
      },
    ],
  },
  cta: {
    title: 'Passez votre institut au numérique dès aujourd’hui',
    text: 'Inscrivez-vous en quelques minutes, ajoutez vos prestations avec l’assistant et commencez à recevoir des réservations.',
  },
  footer: {
    tagline: 'Logiciel de gestion cloud pour instituts de beauté, spas et centres de bien-être.',
    linksAria: 'Liens du pied de page',
    product: 'Produit',
    portal: 'Portail client',
    account: 'Compte',
    legal: 'Mentions légales',
    terms: 'Conditions d’utilisation',
    privacy: 'Confidentialité',
    cookies: 'Politique de cookies',
    rights: 'Tous droits réservés.',
  },
  close: 'Fermer',
};

const es: LandingContent = {
  meta: {
    title: 'OdivonPro Beauty | Software de gestión para centros de estética',
    description:
      'Agenda de citas, enlace de reserva online, asistente de citas con IA en WhatsApp, CRM de clientes, bonos y sesiones, caja e inventario en un solo panel para centros de estética, spa, láser y uñas.',
    ogLocale: 'es_ES',
    faqName: 'OdivonPro Beauty preguntas frecuentes',
  },
  nav: {
    features: 'Funciones',
    screens: 'Pantallas',
    how: 'Cómo funciona',
    faq: 'Preguntas',
    blog: 'Blog',
    sectionsAria: 'Secciones de la página',
    mobileAria: 'Menú móvil',
    openMenu: 'Abrir menú',
    homeAria: 'Inicio de OdivonPro Beauty',
  },
  login: 'Iniciar sesión',
  register: 'Registrarse',
  hero: {
    pill: 'Gestión de nueva generación para centros de estética',
    titleBefore: 'Gestiona tu centro de estética ',
    titleHighlight: 'desde un solo panel',
    titleAfter: '.',
    lead: 'Agenda de citas, enlace de reserva online, asistente de citas con IA, CRM de clientes, bonos y sesiones, caja e inventario. Con OdivonPro Beauty todo tu centro en una pantalla, en cualquier dispositivo.',
    ctaPrimary: 'Regístrate ahora',
    ctaSecondary: 'Ver las pantallas',
    checksAria: 'Ventajas',
    checks: ['Sin instalación', 'Sin tarjeta de crédito', 'En cualquier dispositivo'],
    heroAlt:
      'Panel general de OdivonPro Beauty: citas del día, evolución de ingresos y ocupación en directo',
    mobileAlt: 'Página de reserva online en el móvil de una clienta',
    zoomHero: 'Ampliar la pantalla general',
    zoomMobile: 'Ampliar la pantalla de reserva móvil',
    floatA: 'Nueva reserva online',
    floatB: 'Asistente IA',
    floatBValue: 'Creó una cita por WhatsApp',
  },
  highlightsAria: 'Resumen de la plataforma',
  highlights: [
    { value: '24/7', label: 'Reservas online' },
    { value: 'IA', label: 'Asistente de citas en WhatsApp' },
    { value: 'Multi', label: 'Gestión de sucursales' },
    { value: 'Digital', label: 'Consentimientos y fichas de salud' },
  ],
  audiencesAria: 'Para quién',
  audiencesTitle: 'Diseñado para negocios de belleza de cualquier tamaño',
  audiences: [
    'Centros de estética',
    'Depilación láser',
    'Clínicas de cuidado de la piel',
    'Estudios de uñas',
    'Spa y bienestar',
    'Estudios de cejas y pestañas',
  ],
  screens: {
    eyebrow: 'Pantallas reales de la aplicación',
    title: 'El día a día de tu centro, tal como es',
    text: 'Las imágenes siguientes se tomaron del panel de OdivonPro Beauty con datos de ejemplo. Haz clic en una imagen para ampliarla.',
    zoom: 'ampliar pantalla',
  },
  showcases: [
    {
      eyebrow: 'Agenda inteligente',
      title: 'Planifica especialistas, salas y equipos en una sola agenda',
      text: 'Sigue todas tus citas con estados de colores en vista semanal, diaria y mensual. El sistema detecta los solapamientos por ti.',
      points: [
        'Cita rápida con un clic en una hora libre',
        'Control de solapamientos de especialista, sala y equipo',
        'Contadores de citas confirmadas, pendientes y completadas',
      ],
      alt: 'Agenda semanal de citas por especialista y servicio',
    },
    {
      eyebrow: 'Enlace de reserva',
      title: 'Que tus clientas reserven incluso mientras duermes',
      text: 'Añade tu enlace de reserva a tu perfil de Instagram, a WhatsApp y a tu ficha de Google. La clienta elige el servicio, la especialista y una hora libre, y la cita llega a tu agenda.',
      points: [
        'Sin registro ni aplicación',
        'Enlaces propios para cada especialista',
        'Horas libres reales según horarios y ausencias',
      ],
      alt: 'Página de reserva online donde la clienta elige servicio, especialista, día y hora',
    },
    {
      eyebrow: 'Asistente de citas con IA',
      title: 'Que la IA responda los mensajes y cree la cita',
      text: 'El asistente conoce tus servicios y tus horas libres. Habla con naturalidad con tus clientas en tu página de reservas y en WhatsApp, encuentra la hora adecuada y anota la cita en tu agenda.',
      points: [
        'Integrado con WhatsApp Business',
        'Instrucciones y promociones propias de tu salón',
        'Estadísticas mensuales de mensajes y citas',
      ],
      alt: 'Asistente de citas con IA: chat de prueba y cita creada',
    },
    {
      eyebrow: 'CRM de clientes',
      title: 'Conoce a cada clienta y haz que vuelva',
      text: 'Datos de contacto, segmento, declaración de salud, tipo de piel e historial de bonos y sesiones en un solo perfil. Ve de un vistazo a tus clientas VIP y a las que estás a punto de perder.',
      points: [
        'Declaraciones de salud y consentimientos digitales',
        'Saldo de monedero y seguimiento de plazos',
        'Promociones dirigidas con segmentos y etiquetas',
      ],
      alt: 'Lista del CRM de clientes con segmento, contacto y estado',
    },
    {
      eyebrow: 'Centro de informes',
      title: 'Toma el pulso a tu negocio con datos reales',
      text: 'Ingresos, ocupación de sesiones, rendimiento de especialistas, conversión de consultas en ventas y movimientos de caja en informes listos. Exporta a Excel con un clic.',
      points: [
        'Desglose por forma de pago y grupo de servicios',
        'Rendimiento de especialistas y personal',
        'Exportación a Excel / CSV',
      ],
      alt: 'Centro de informes: ingresos, ocupación y formas de pago',
    },
  ],
  features: {
    eyebrow: 'Todas las funciones',
    title: 'Todo lo que necesitas en un solo lugar',
    text: 'Un panel sencillo en lugar de cuadernos, hojas de cálculo y aplicaciones por separado.',
    items: [
      {
        title: 'Bonos y sesiones',
        text: 'Controla automáticamente los bonos vendidos, las sesiones restantes y las fechas de caducidad.',
      },
      {
        title: 'Personal y turnos',
        text: 'Turnos, ausencias, incentivos y comisiones en un solo lugar.',
      },
      {
        title: 'Caja y cobros',
        text: 'Cobros en efectivo, tarjeta y transferencia, facturas y gastos.',
      },
      {
        title: 'Inventario y compras',
        text: 'Stock de productos, avisos de nivel crítico y pedidos a proveedores.',
      },
      { title: 'Promociones', text: 'Crea y sigue promociones para tus segmentos de clientes.' },
      {
        title: 'Salud y consentimiento',
        text: 'Recoge y guarda los consentimientos de forma digital.',
      },
      {
        title: 'Lista de espera',
        text: 'Recoge solicitudes para horas llenas y aprovecha las cancelaciones al momento.',
      },
      {
        title: 'Estudio de uñas',
        text: 'Seguimiento de diseños, códigos de color y garantías para manicuristas.',
      },
      {
        title: 'Roles y permisos',
        text: 'Permisos separados para recepción, especialistas, caja y dirección.',
      },
      {
        title: 'Varias sucursales',
        text: 'Gestiona todas tus sucursales desde una cuenta, con informes por sucursal.',
      },
      {
        title: 'En cualquier dispositivo',
        text: 'Funciona en ordenador, tableta y móvil sin instalar nada.',
      },
      {
        title: 'Portal de clientes',
        text: 'Tus clientas ven sus propias citas y sesiones restantes.',
      },
    ],
  },
  steps: {
    eyebrow: 'Cómo funciona',
    title: 'Empieza en tres pasos',
    items: [
      { title: 'Regístrate', text: 'Crea tu cuenta con tu correo electrónico en pocos minutos.' },
      {
        title: 'Asistente de configuración',
        text: 'Añade tus servicios, especialistas y horarios con plantillas listas.',
      },
      {
        title: 'Empieza a recibir citas',
        text: 'Comparte tu enlace de reserva y verás cómo se llena tu agenda.',
      },
    ],
    cta: 'Crea tu cuenta',
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Lo que más nos preguntan',
    items: [
      {
        q: '¿Qué es OdivonPro Beauty?',
        a: 'Es un software de gestión en la nube creado para centros de estética, spa, láser y uñas. Reúne citas, clientes, bonos y sesiones, personal, caja, inventario e informes en un solo panel.',
      },
      {
        q: '¿Tengo que instalar un programa en mi ordenador?',
        a: 'No. OdivonPro Beauty funciona en el navegador; puedes entrar desde un ordenador, una tableta o un móvil. Si quieres, también puedes añadirlo a tu pantalla de inicio como aplicación.',
      },
      {
        q: '¿Cómo reservan online mis clientas?',
        a: 'Recibes un enlace de reserva propio. Tu clienta lo abre y elige el servicio, la especialista, el día y la hora. No necesita registrarse ni descargar nada; la cita llega a tu agenda.',
      },
      {
        q: '¿Qué hace el asistente de citas con IA?',
        a: 'El asistente con IA conoce tus servicios y horas libres. Responde a tus clientas en tu página de reservas y en WhatsApp, encuentra la hora adecuada y crea la cita.',
      },
      {
        q: 'Tengo varias sucursales. ¿Puedo gestionarlas todas?',
        a: 'Sí. Puedes gestionar todas tus sucursales desde una cuenta y ver agenda, personal, caja e informes por sucursal.',
      },
      {
        q: '¿Están seguros mis datos?',
        a: 'Tus datos se guardan en una infraestructura en la nube segura, con conexiones cifradas. Los permisos por rol y el registro de actividad muestran quién cambió qué. Los procesos de consentimiento están incluidos.',
      },
    ],
  },
  cta: {
    title: 'Lleva tu centro al mundo digital hoy',
    text: 'Regístrate en pocos minutos, añade tus servicios con el asistente y empieza a recibir citas.',
  },
  footer: {
    tagline: 'Software de gestión en la nube para centros de estética, spa y bienestar.',
    linksAria: 'Enlaces del pie de página',
    product: 'Producto',
    portal: 'Portal de clientes',
    account: 'Cuenta',
    legal: 'Legal',
    terms: 'Condiciones de uso',
    privacy: 'Privacidad',
    cookies: 'Política de cookies',
    rights: 'Todos los derechos reservados.',
  },
  close: 'Cerrar',
};

const ar: LandingContent = {
  meta: {
    title: 'OdivonPro Beauty | برنامج إدارة مراكز التجميل',
    description:
      'تقويم المواعيد ورابط الحجز عبر الإنترنت ومساعد حجز بالذكاء الاصطناعي على واتساب وإدارة العملاء والباقات والجلسات والصندوق والمخزون في لوحة واحدة لمراكز التجميل والسبا والليزر والأظافر.',
    ogLocale: 'ar_AR',
    faqName: 'OdivonPro Beauty الأسئلة الشائعة',
  },
  nav: {
    features: 'المزايا',
    screens: 'الشاشات',
    how: 'كيف يعمل',
    faq: 'الأسئلة الشائعة',
    blog: 'المدونة',
    sectionsAria: 'أقسام الصفحة',
    mobileAria: 'قائمة الجوال',
    openMenu: 'فتح القائمة',
    homeAria: 'الصفحة الرئيسية لـ OdivonPro Beauty',
  },
  login: 'تسجيل الدخول',
  register: 'إنشاء حساب',
  hero: {
    pill: 'جيل جديد من إدارة مراكز التجميل',
    titleBefore: 'أدِر مركز التجميل الخاص بك ',
    titleHighlight: 'من لوحة واحدة',
    titleAfter: '.',
    lead: 'تقويم المواعيد، رابط الحجز عبر الإنترنت، مساعد الحجز بالذكاء الاصطناعي، إدارة العملاء، الباقات والجلسات، الصندوق والمخزون. مع OdivonPro Beauty يعمل مركزك بالكامل على شاشة واحدة ومن أي جهاز.',
    ctaPrimary: 'سجّل الآن',
    ctaSecondary: 'استعرض الشاشات',
    checksAria: 'أبرز المزايا',
    checks: ['لا يحتاج إلى تثبيت', 'لا حاجة لبطاقة ائتمان', 'يعمل على كل الأجهزة'],
    heroAlt: 'لوحة OdivonPro Beauty العامة: مواعيد اليوم واتجاه الإيرادات ونسبة الإشغال المباشرة',
    mobileAlt: 'صفحة الحجز عبر الإنترنت على هاتف العميلة',
    zoomHero: 'تكبير شاشة النظرة العامة',
    zoomMobile: 'تكبير شاشة الحجز على الجوال',
    floatA: 'حجز جديد عبر الإنترنت',
    floatB: 'المساعد الذكي',
    floatBValue: 'أنشأ موعدًا عبر واتساب',
  },
  highlightsAria: 'ملخص المنصة',
  highlights: [
    { value: '24/7', label: 'حجز عبر الإنترنت' },
    { value: 'AI', label: 'مساعد حجز على واتساب' },
    { value: 'متعدد', label: 'إدارة الفروع' },
    { value: 'رقمي', label: 'نماذج الموافقة والصحة' },
  ],
  audiencesAria: 'لمن صُمم',
  audiencesTitle: 'مصمم لأعمال التجميل بجميع أحجامها',
  audiences: [
    'مراكز التجميل',
    'إزالة الشعر بالليزر',
    'عيادات العناية بالبشرة',
    'استوديوهات الأظافر',
    'السبا والعافية',
    'استوديوهات الحواجب والرموش',
  ],
  screens: {
    eyebrow: 'شاشات حقيقية من التطبيق',
    title: 'يوم مركزك كما هو تمامًا',
    text: 'التُقطت الصور التالية من لوحة OdivonPro Beauty ببيانات تجريبية. انقر على أي صورة لتكبيرها.',
    zoom: 'تكبير الشاشة',
  },
  showcases: [
    {
      eyebrow: 'تقويم مواعيد ذكي',
      title: 'خطّط للأخصائيين والغرف والأجهزة في تقويم واحد',
      text: 'تابع جميع مواعيدك بحالات ملوّنة في العرض الأسبوعي واليومي والشهري. النظام يكتشف التعارضات نيابةً عنك.',
      points: [
        'حجز سريع بالنقر على وقت فارغ',
        'فحص تعارض الأخصائي والغرفة والجهاز',
        'عدادات للمواعيد المؤكدة والمعلقة والمكتملة',
      ],
      alt: 'تقويم المواعيد الأسبوعي حسب الأخصائي والخدمة',
    },
    {
      eyebrow: 'رابط الحجز',
      title: 'دع عملاءك يحجزون حتى وأنت نائم',
      text: 'أضف رابط الحجز الخاص بك إلى حسابك على إنستغرام وواتساب وصفحة نشاطك على Google. تختار العميلة الخدمة والأخصائي والوقت المتاح، فيصل الموعد إلى تقويمك.',
      points: [
        'دون تسجيل أو تطبيق',
        'روابط خاصة لكل أخصائي',
        'أوقات متاحة فعلية حسب ساعات العمل والإجازات',
      ],
      alt: 'صفحة الحجز عبر الإنترنت لاختيار الخدمة والأخصائي واليوم والساعة',
    },
    {
      eyebrow: 'مساعد الحجز بالذكاء الاصطناعي',
      title: 'دع الذكاء الاصطناعي يرد على الرسائل وينشئ الموعد',
      text: 'يعرف المساعد خدماتك وأوقاتك المتاحة. يتحدث بلغة طبيعية مع عملائك في صفحة الحجز وعلى رقم واتساب، ويجد الوقت المناسب ويسجّل الموعد في التقويم.',
      points: [
        'متكامل مع واتساب للأعمال',
        'تعليمات وعروض خاصة بصالونك',
        'إحصاءات شهرية للرسائل والمواعيد',
      ],
      alt: 'مساعد الحجز بالذكاء الاصطناعي: محادثة تجريبية وموعد تم إنشاؤه',
    },
    {
      eyebrow: 'إدارة علاقات العملاء',
      title: 'اعرف كل عميل واجعله يعود مجددًا',
      text: 'بيانات الاتصال والشريحة والإقرار الصحي ونوع البشرة وسجل الباقات والجلسات في ملف واحد. اعرف عملاءك المميزين ومن أوشكت على خسارتهم بنظرة واحدة.',
      points: [
        'إقرارات صحية ونماذج موافقة رقمية',
        'رصيد المحفظة ومتابعة الأقساط',
        'حملات موجهة حسب الشرائح والوسوم',
      ],
      alt: 'قائمة العملاء مع الشريحة وبيانات الاتصال والحالة',
    },
    {
      eyebrow: 'مركز التقارير',
      title: 'تابع نبض عملك ببيانات حقيقية',
      text: 'الإيرادات وإشغال الجلسات وأداء الأخصائيين وتحويل الاستشارات إلى مبيعات وحركات الصندوق في تقارير جاهزة. صدّرها إلى Excel بنقرة واحدة.',
      points: [
        'تفصيل حسب طريقة الدفع ومجموعة الخدمات',
        'أداء الأخصائيين والموظفين',
        'تصدير إلى Excel / CSV',
      ],
      alt: 'مركز التقارير: الإيرادات وإشغال الجلسات وطرق الدفع',
    },
  ],
  features: {
    eyebrow: 'جميع المزايا',
    title: 'كل ما تحتاجه في مكان واحد',
    text: 'لوحة واحدة بسيطة بدلًا من الدفاتر والجداول والتطبيقات المتفرقة.',
    items: [
      {
        title: 'الباقات والجلسات',
        text: 'تتبّع تلقائيًا الباقات المباعة والجلسات المتبقية وتواريخ الانتهاء.',
      },
      { title: 'الموظفون والورديات', text: 'الورديات والإجازات والمكافآت والعمولات في مكان واحد.' },
      {
        title: 'الصندوق والتحصيل',
        text: 'التحصيل نقدًا وبالبطاقة والتحويل، والفواتير والمصروفات.',
      },
      { title: 'المخزون والمشتريات', text: 'مخزون المنتجات وتنبيهات الحد الأدنى وطلبات الموردين.' },
      { title: 'الحملات', text: 'أنشئ حملات لشرائح عملائك وتابعها.' },
      { title: 'الإقرار الصحي والموافقة', text: 'اجمع موافقات الخصوصية والعلاج واحفظها رقميًا.' },
      {
        title: 'قائمة الانتظار',
        text: 'اجمع الطلبات على الأوقات الممتلئة واستفد من الإلغاءات فورًا.',
      },
      { title: 'استوديو الأظافر', text: 'تتبّع التصاميم ورموز الألوان والضمان لفنانات الأظافر.' },
      {
        title: 'الأدوار والصلاحيات',
        text: 'صلاحيات منفصلة للاستقبال والأخصائيين والصندوق والإدارة.',
      },
      { title: 'فروع متعددة', text: 'أدِر جميع فروعك من حساب واحد مع تقارير لكل فرع.' },
      { title: 'على كل الأجهزة', text: 'يعمل على الحاسوب والجهاز اللوحي والهاتف دون تثبيت.' },
      { title: 'بوابة العملاء', text: 'يرى عملاؤك مواعيدهم وجلساتهم المتبقية بأنفسهم.' },
    ],
  },
  steps: {
    eyebrow: 'كيف يعمل',
    title: 'ابدأ في ثلاث خطوات',
    items: [
      { title: 'أنشئ حسابًا', text: 'أنشئ حسابك ببريدك الإلكتروني في دقائق.' },
      { title: 'معالج الإعداد', text: 'أضف خدماتك وأخصائييك وساعات العمل بقوالب جاهزة.' },
      { title: 'ابدأ باستقبال الحجوزات', text: 'شارك رابط الحجز وشاهد تقويمك يمتلئ.' },
    ],
    cta: 'أنشئ حسابك',
  },
  faq: {
    eyebrow: 'الأسئلة الشائعة',
    title: 'ما يسأل عنه الجميع',
    items: [
      {
        q: 'ما هو OdivonPro Beauty؟',
        a: 'برنامج إدارة سحابي مصمم لمراكز التجميل والسبا والليزر والأظافر. يجمع المواعيد والعملاء والباقات والجلسات والموظفين والصندوق والمخزون والتقارير في لوحة واحدة.',
      },
      {
        q: 'هل أحتاج إلى تثبيت برنامج على حاسوبي؟',
        a: 'لا. يعمل OdivonPro Beauty من المتصفح، ويمكنك الدخول من الحاسوب أو الجهاز اللوحي أو الهاتف. ويمكنك أيضًا إضافته إلى شاشتك الرئيسية كتطبيق.',
      },
      {
        q: 'كيف يحجز عملائي عبر الإنترنت؟',
        a: 'تحصل على رابط حجز خاص بك. تفتحه العميلة وتختار الخدمة والأخصائي واليوم والساعة. لا حاجة إلى تسجيل أو تنزيل تطبيق، ويصل الموعد إلى تقويمك.',
      },
      {
        q: 'ماذا يفعل مساعد الحجز بالذكاء الاصطناعي؟',
        a: 'يعرف المساعد الذكي خدماتك وأوقاتك المتاحة، ويرد على عملائك في صفحة الحجز وعلى واتساب، ويجد الوقت المناسب وينشئ الموعد.',
      },
      {
        q: 'لدي أكثر من فرع، هل يمكنني إدارتها كلها؟',
        a: 'نعم. يمكنك إدارة جميع فروعك من حساب واحد ورؤية التقويم والموظفين والصندوق والتقارير لكل فرع.',
      },
      {
        q: 'هل بياناتي آمنة؟',
        a: 'تُحفظ بياناتك في بنية سحابية آمنة عبر اتصالات مشفّرة. تُظهر الصلاحيات حسب الدور وسجلات العمليات من غيّر ماذا. وإجراءات الموافقة مدمجة في النظام.',
      },
    ],
  },
  cta: {
    title: 'انقل مركزك إلى العالم الرقمي اليوم',
    text: 'سجّل في دقائق، وأضف خدماتك بمعالج الإعداد، وابدأ باستقبال الحجوزات.',
  },
  footer: {
    tagline: 'برنامج إدارة سحابي لمراكز التجميل والسبا والعافية.',
    linksAria: 'روابط التذييل',
    product: 'المنتج',
    portal: 'بوابة العملاء',
    account: 'الحساب',
    legal: 'قانوني',
    terms: 'شروط الاستخدام',
    privacy: 'الخصوصية',
    cookies: 'سياسة ملفات تعريف الارتباط',
    rights: 'جميع الحقوق محفوظة.',
  },
  close: 'إغلاق',
};

const ru: LandingContent = {
  meta: {
    title: 'OdivonPro Beauty | Программа для управления салоном красоты',
    description:
      'Календарь записей, ссылка для онлайн-записи, ИИ-ассистент записи в WhatsApp, CRM клиентов, абонементы и сеансы, касса и склад в одной панели для салонов красоты, спа, лазерных и ногтевых студий.',
    ogLocale: 'ru_RU',
    faqName: 'OdivonPro Beauty частые вопросы',
  },
  nav: {
    features: 'Возможности',
    screens: 'Экраны',
    how: 'Как это работает',
    faq: 'Вопросы',
    blog: 'Блог',
    sectionsAria: 'Разделы страницы',
    mobileAria: 'Мобильное меню',
    openMenu: 'Открыть меню',
    homeAria: 'Главная страница OdivonPro Beauty',
  },
  login: 'Войти',
  register: 'Регистрация',
  hero: {
    pill: 'Управление салоном красоты нового поколения',
    titleBefore: 'Управляйте салоном красоты ',
    titleHighlight: 'из одной панели',
    titleAfter: '.',
    lead: 'Календарь записей, ссылка для онлайн-записи, ИИ-ассистент, CRM клиентов, абонементы и сеансы, касса и склад. С OdivonPro Beauty весь салон на одном экране, на любом устройстве.',
    ctaPrimary: 'Зарегистрироваться',
    ctaSecondary: 'Посмотреть экраны',
    checksAria: 'Преимущества',
    checks: ['Без установки', 'Без банковской карты', 'Работает на любом устройстве'],
    heroAlt:
      'Обзорная панель OdivonPro Beauty: записи на сегодня, динамика выручки и загрузка в реальном времени',
    mobileAlt: 'Страница онлайн-записи на телефоне клиентки',
    zoomHero: 'Увеличить обзорный экран',
    zoomMobile: 'Увеличить экран мобильной записи',
    floatA: 'Новая онлайн-запись',
    floatB: 'ИИ-ассистент',
    floatBValue: 'Записал клиентку через WhatsApp',
  },
  highlightsAria: 'Кратко о платформе',
  highlights: [
    { value: '24/7', label: 'Онлайн-запись' },
    { value: 'ИИ', label: 'Ассистент записи в WhatsApp' },
    { value: 'Сеть', label: 'Управление филиалами' },
    { value: 'Онлайн', label: 'Согласия и анкеты здоровья' },
  ],
  audiencesAria: 'Для кого',
  audiencesTitle: 'Создано для бьюти-бизнеса любого масштаба',
  audiences: [
    'Салоны красоты',
    'Лазерная эпиляция',
    'Косметологические клиники',
    'Ногтевые студии',
    'Спа и велнес',
    'Студии бровей и ресниц',
  ],
  screens: {
    eyebrow: 'Настоящие экраны приложения',
    title: 'Рабочий день вашего салона как он есть',
    text: 'Изображения ниже сделаны в панели OdivonPro Beauty на демонстрационных данных. Нажмите на изображение, чтобы увеличить его.',
    zoom: 'увеличить экран',
  },
  showcases: [
    {
      eyebrow: 'Умный календарь записей',
      title: 'Планируйте мастеров, кабинеты и аппараты в одном календаре',
      text: 'Следите за всеми записями с цветными статусами в виде недели, дня и месяца. Пересечения система находит за вас.',
      points: [
        'Быстрая запись по клику на свободное время',
        'Проверка пересечений мастера, кабинета и аппарата',
        'Счётчики подтверждённых, ожидающих и завершённых записей',
      ],
      alt: 'Недельный календарь записей по мастерам и услугам',
    },
    {
      eyebrow: 'Ссылка для записи',
      title: 'Клиенты записываются, даже пока вы спите',
      text: 'Добавьте свою ссылку для записи в профиль Instagram, WhatsApp и карточку Google. Клиентка выбирает услугу, мастера и свободное время, и запись появляется в вашем календаре.',
      points: [
        'Без регистрации и приложений',
        'Отдельные ссылки для каждого мастера',
        'Реальные свободные окна с учётом графика и отпусков',
      ],
      alt: 'Страница онлайн-записи: выбор услуги, мастера, дня и времени',
    },
    {
      eyebrow: 'ИИ-ассистент записи',
      title: 'Пусть ИИ отвечает на сообщения и сам создаёт запись',
      text: 'Ассистент знает ваши услуги и свободное время. Он естественно общается с клиентами на странице записи и в WhatsApp, подбирает удобное время и вносит запись в календарь.',
      points: [
        'Интеграция с WhatsApp Business',
        'Собственные инструкции и акции вашего салона',
        'Ежемесячная статистика сообщений и записей',
      ],
      alt: 'ИИ-ассистент записи: тестовый чат и созданная запись',
    },
    {
      eyebrow: 'CRM клиентов',
      title: 'Знайте каждого клиента и возвращайте его снова',
      text: 'Контакты, сегмент, анкета здоровья, тип кожи, история абонементов и сеансов в одном профиле. VIP-клиенты и те, кого вы можете потерять, видны сразу.',
      points: [
        'Анкеты здоровья и электронные согласия',
        'Баланс кошелька и контроль рассрочек',
        'Целевые акции по сегментам и меткам',
      ],
      alt: 'Список CRM клиентов с сегментом, контактами и статусом',
    },
    {
      eyebrow: 'Центр отчётов',
      title: 'Держите руку на пульсе бизнеса с реальными данными',
      text: 'Выручка, загрузка сеансов, эффективность мастеров, конверсия консультаций в продажи и движение кассы в готовых отчётах. Экспорт в Excel в один клик.',
      points: [
        'Разбивка по способам оплаты и группам услуг',
        'Эффективность мастеров и персонала',
        'Экспорт в Excel / CSV',
      ],
      alt: 'Центр отчётов: выручка, загрузка сеансов и способы оплаты',
    },
  ],
  features: {
    eyebrow: 'Все возможности',
    title: 'Всё необходимое в одном месте',
    text: 'Одна простая панель вместо отдельных тетрадей, таблиц и приложений.',
    items: [
      {
        title: 'Абонементы и сеансы',
        text: 'Автоматически отслеживайте проданные абонементы, оставшиеся сеансы и сроки действия.',
      },
      { title: 'Персонал и смены', text: 'Смены, отпуска, премии и комиссии в одном месте.' },
      { title: 'Касса и оплаты', text: 'Наличные, карты и переводы, счета и расходы.' },
      {
        title: 'Склад и закупки',
        text: 'Остатки товаров, оповещения о минимальном запасе и заказы поставщикам.',
      },
      { title: 'Акции', text: 'Создавайте и отслеживайте акции для сегментов клиентов.' },
      {
        title: 'Здоровье и согласия',
        text: 'Собирайте и храните согласия на обработку данных и процедуры в электронном виде.',
      },
      {
        title: 'Лист ожидания',
        text: 'Собирайте заявки на занятое время и сразу заполняйте отмены.',
      },
      {
        title: 'Ногтевая студия',
        text: 'Учёт дизайнов, кодов цвета и гарантий для мастеров маникюра.',
      },
      {
        title: 'Роли и права',
        text: 'Отдельные права для администратора, мастеров, кассира и руководителя.',
      },
      {
        title: 'Несколько филиалов',
        text: 'Управляйте всеми филиалами из одного аккаунта, отчёты по филиалам.',
      },
      {
        title: 'На любом устройстве',
        text: 'Работает на компьютере, планшете и телефоне без установки.',
      },
      { title: 'Портал клиента', text: 'Клиенты сами видят свои записи и оставшиеся сеансы.' },
    ],
  },
  steps: {
    eyebrow: 'Как это работает',
    title: 'Начните за три шага',
    items: [
      {
        title: 'Зарегистрируйтесь',
        text: 'Создайте аккаунт по электронной почте за несколько минут.',
      },
      {
        title: 'Мастер настройки',
        text: 'Добавьте услуги, мастеров и график работы с помощью готовых шаблонов.',
      },
      {
        title: 'Принимайте записи',
        text: 'Поделитесь ссылкой для записи, и ваш календарь начнёт заполняться.',
      },
    ],
    cta: 'Создать аккаунт',
  },
  faq: {
    eyebrow: 'Частые вопросы',
    title: 'Что вас интересует',
    items: [
      {
        q: 'Что такое OdivonPro Beauty?',
        a: 'Это облачная программа для управления салонами красоты, спа, лазерными и ногтевыми студиями. Она объединяет записи, клиентов, абонементы и сеансы, персонал, кассу, склад и отчёты в одной панели.',
      },
      {
        q: 'Нужно ли устанавливать программу на компьютер?',
        a: 'Нет. OdivonPro Beauty работает в браузере; входите с компьютера, планшета или телефона. При желании его можно добавить на главный экран как приложение.',
      },
      {
        q: 'Как клиенты записываются онлайн?',
        a: 'Вы получаете личную ссылку для записи. Клиентка открывает её и выбирает услугу, мастера, день и время. Регистрация и приложение не нужны; запись появляется в вашем календаре.',
      },
      {
        q: 'Что делает ИИ-ассистент записи?',
        a: 'ИИ-ассистент знает ваши услуги и свободное время. Он отвечает клиентам на странице записи и в WhatsApp, подбирает удобное время и создаёт запись.',
      },
      {
        q: 'У меня несколько филиалов. Можно управлять всеми?',
        a: 'Да. Все филиалы управляются из одного аккаунта, а календарь, персонал, касса и отчёты доступны по каждому филиалу.',
      },
      {
        q: 'Мои данные в безопасности?',
        a: 'Данные хранятся в защищённой облачной инфраструктуре и передаются по зашифрованному соединению. Права по ролям и журнал действий показывают, кто что изменил. Процессы получения согласий встроены в систему.',
      },
    ],
  },
  cta: {
    title: 'Переведите салон в цифровой формат уже сегодня',
    text: 'Зарегистрируйтесь за несколько минут, добавьте услуги с помощью мастера настройки и начните принимать записи.',
  },
  footer: {
    tagline: 'Облачная программа для управления салонами красоты, спа и велнес-центрами.',
    linksAria: 'Ссылки в подвале',
    product: 'Продукт',
    portal: 'Портал клиента',
    account: 'Аккаунт',
    legal: 'Правовая информация',
    terms: 'Условия использования',
    privacy: 'Конфиденциальность',
    cookies: 'Политика cookie',
    rights: 'Все права защищены.',
  },
  close: 'Закрыть',
};

export const LANDING_CONTENT: Record<SupportedLang, LandingContent> = {
  tr,
  en,
  de,
  fr,
  es,
  ar,
  ru,
};
