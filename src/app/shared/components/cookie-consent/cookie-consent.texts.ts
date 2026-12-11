import { SupportedLang } from '../../../core/i18n/i18n.types';

export interface CookieConsentTexts {
  title: string;
  text: string;
  details: string;
  cookies: string;
  and: string;
  privacy: string;
  necessary: string;
  necessaryText: string;
  analytics: string;
  analyticsText: string;
  marketing: string;
  marketingText: string;
  save: string;
  preferences: string;
  reject: string;
  acceptAll: string;
}

/** Cookie banner texts per language (shown on the public pages, so it follows the language selector). */
export const COOKIE_CONSENT_TEXTS: Record<SupportedLang, CookieConsentTexts> = {
  tr: {
    title: 'Çerez tercihleriniz',
    text: 'Oturumunuzu güvenle açık tutmak için zorunlu çerezleri kullanıyoruz. İzin verirseniz hizmeti geliştirmek için anonim kullanım istatistikleri (Google Analytics) toplar, reklamlarımızın etkisini ölçmek için pazarlama çerezleri (Meta Pikseli) kullanırız.',
    details: 'Ayrıntılar için',
    cookies: 'Çerez Politikası',
    and: 've',
    privacy: 'Gizlilik Politikası',
    necessary: 'Zorunlu',
    necessaryText: 'Oturum, güvenlik, dil ve tema tercihi. Kapatılamaz.',
    analytics: 'Analitik',
    analyticsText: 'Anonim sayfa görüntüleme ve kullanım ölçümü.',
    marketing: 'Pazarlama',
    marketingText: 'Instagram ve Facebook reklamlarının üyeliğe dönüşümünü ölçme (Meta Pikseli).',
    save: 'Seçimimi kaydet',
    preferences: 'Tercihler',
    reject: 'Reddet',
    acceptAll: 'Tümünü kabul et',
  },
  en: {
    title: 'Your cookie preferences',
    text: 'We use necessary cookies to keep your session secure. With your permission we also collect anonymous usage statistics (Google Analytics) to improve the service and use marketing cookies (Meta Pixel) to measure our ads.',
    details: 'Details:',
    cookies: 'Cookie Policy',
    and: 'and',
    privacy: 'Privacy Policy',
    necessary: 'Necessary',
    necessaryText: 'Session, security, language and theme. Cannot be turned off.',
    analytics: 'Analytics',
    analyticsText: 'Anonymous page views and usage measurement.',
    marketing: 'Marketing',
    marketingText: 'Measuring sign-ups from Instagram and Facebook ads (Meta Pixel).',
    save: 'Save my choice',
    preferences: 'Preferences',
    reject: 'Reject',
    acceptAll: 'Accept all',
  },
  de: {
    title: 'Ihre Cookie-Einstellungen',
    text: 'Wir verwenden notwendige Cookies, um Ihre Sitzung sicher zu halten. Mit Ihrer Zustimmung erfassen wir anonyme Nutzungsstatistiken (Google Analytics) zur Verbesserung des Dienstes und nutzen Marketing-Cookies (Meta-Pixel), um unsere Werbung zu messen.',
    details: 'Details:',
    cookies: 'Cookie-Richtlinie',
    and: 'und',
    privacy: 'Datenschutzerklärung',
    necessary: 'Notwendig',
    necessaryText: 'Sitzung, Sicherheit, Sprache und Design. Nicht abschaltbar.',
    analytics: 'Statistik',
    analyticsText: 'Anonyme Seitenaufrufe und Nutzungsmessung.',
    marketing: 'Marketing',
    marketingText: 'Messung von Registrierungen aus Instagram- und Facebook-Werbung (Meta-Pixel).',
    save: 'Auswahl speichern',
    preferences: 'Einstellungen',
    reject: 'Ablehnen',
    acceptAll: 'Alle akzeptieren',
  },
  fr: {
    title: 'Vos préférences de cookies',
    text: 'Nous utilisons des cookies nécessaires pour sécuriser votre session. Avec votre accord, nous collectons aussi des statistiques d’usage anonymes (Google Analytics) pour améliorer le service et utilisons des cookies marketing (pixel Meta) pour mesurer nos publicités.',
    details: 'Détails :',
    cookies: 'Politique de cookies',
    and: 'et',
    privacy: 'Politique de confidentialité',
    necessary: 'Nécessaires',
    necessaryText: 'Session, sécurité, langue et thème. Impossible à désactiver.',
    analytics: 'Statistiques',
    analyticsText: 'Mesure anonyme des pages vues et de l’usage.',
    marketing: 'Marketing',
    marketingText:
      'Mesure des inscriptions issues des publicités Instagram et Facebook (pixel Meta).',
    save: 'Enregistrer mon choix',
    preferences: 'Préférences',
    reject: 'Refuser',
    acceptAll: 'Tout accepter',
  },
  es: {
    title: 'Tus preferencias de cookies',
    text: 'Usamos cookies necesarias para mantener tu sesión segura. Si lo permites, también recogemos estadísticas de uso anónimas (Google Analytics) para mejorar el servicio y usamos cookies de marketing (píxel de Meta) para medir nuestros anuncios.',
    details: 'Más información:',
    cookies: 'Política de cookies',
    and: 'y',
    privacy: 'Política de privacidad',
    necessary: 'Necesarias',
    necessaryText: 'Sesión, seguridad, idioma y tema. No se pueden desactivar.',
    analytics: 'Analíticas',
    analyticsText: 'Medición anónima de visitas y uso.',
    marketing: 'Marketing',
    marketingText: 'Medición de registros desde anuncios de Instagram y Facebook (píxel de Meta).',
    save: 'Guardar mi elección',
    preferences: 'Preferencias',
    reject: 'Rechazar',
    acceptAll: 'Aceptar todo',
  },
  ar: {
    title: 'تفضيلات ملفات تعريف الارتباط',
    text: 'نستخدم ملفات تعريف الارتباط الضرورية للحفاظ على أمان جلستك. وبموافقتك نجمع إحصاءات استخدام مجهولة الهوية (Google Analytics) لتحسين الخدمة، ونستخدم ملفات تسويقية (Meta Pixel) لقياس أثر إعلاناتنا.',
    details: 'للتفاصيل:',
    cookies: 'سياسة ملفات تعريف الارتباط',
    and: 'و',
    privacy: 'سياسة الخصوصية',
    necessary: 'ضرورية',
    necessaryText: 'الجلسة والأمان واللغة والمظهر. لا يمكن إيقافها.',
    analytics: 'تحليلية',
    analyticsText: 'قياس مجهول الهوية لمشاهدات الصفحات والاستخدام.',
    marketing: 'تسويقية',
    marketingText: 'قياس التسجيلات القادمة من إعلانات إنستغرام وفيسبوك (Meta Pixel).',
    save: 'حفظ اختياري',
    preferences: 'التفضيلات',
    reject: 'رفض',
    acceptAll: 'قبول الكل',
  },
  ru: {
    title: 'Настройки cookie',
    text: 'Мы используем необходимые cookie, чтобы ваша сессия оставалась защищённой. С вашего согласия мы также собираем анонимную статистику использования (Google Analytics) для улучшения сервиса и используем маркетинговые cookie (пиксель Meta) для оценки нашей рекламы.',
    details: 'Подробнее:',
    cookies: 'Политика cookie',
    and: 'и',
    privacy: 'Политика конфиденциальности',
    necessary: 'Необходимые',
    necessaryText: 'Сессия, безопасность, язык и тема. Отключить нельзя.',
    analytics: 'Аналитика',
    analyticsText: 'Анонимный учёт просмотров страниц и использования.',
    marketing: 'Маркетинг',
    marketingText: 'Оценка регистраций из рекламы в Instagram и Facebook (пиксель Meta).',
    save: 'Сохранить выбор',
    preferences: 'Настройки',
    reject: 'Отклонить',
    acceptAll: 'Принять все',
  },
};
