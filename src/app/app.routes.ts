import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Route,
  Router,
  Routes,
  UrlSegment,
} from '@angular/router';
import { Auth } from './core/auth';
import { subscriptionGuard } from './core/subscription/subscription.guard';
import { WorkspaceDefinition } from './core/beauty.model';
import { WORKSPACES } from './core/workspace-definitions';
import { findBlogPost } from './features/blog/blog-posts';

const authGuard: CanActivateFn = async () => {
  const auth = inject(Auth);
  const router = inject(Router);
  return (await auth.isReadyAndAuthenticated()) ? true : router.parseUrl('/login');
};
/** Visitors see the promotional page at "/"; signed-in users go straight to the panel. */
const landingGuard: CanActivateFn = async () => {
  const auth = inject(Auth);
  const router = inject(Router);
  return (await auth.isReadyAndAuthenticated()) ? router.parseUrl('/dashboard') : true;
};
const workspace = (path: string, definition: WorkspaceDefinition): Routes[number] => ({
  path,
  loadComponent: () => import('./features/workspace/workspace/workspace').then((m) => m.Workspace),
  title: definition.title,
  data: { definition },
});
const workspaceRoutes = [
  ['customers', 'customers'],
  ['consultations', 'consultations'],
  ['customer-health', 'health'],
  ['consents', 'consents'],
  ['services', 'services'],
  ['service-categories', 'categories'],
  ['service-packages', 'packageCatalog'],
  ['packages', 'packages'],
  ['sessions', 'sessions'],
  ['devices', 'devices'],
  ['rooms', 'rooms'],
  ['staff', 'staff'],
  ['shifts', 'shifts'],
  ['time-off', 'timeOff'],
  ['payments', 'payments'],
  ['invoices', 'invoices'],
  ['expenses', 'expenses'],
  ['products', 'products'],
  ['inventory-transactions', 'inventory'],
  ['suppliers', 'suppliers'],
  ['commissions', 'commissions'],
  ['campaigns', 'campaigns'],
  ['waitlist', 'waitlist'],
  ['audit-logs', 'audit'],
  ['settings', 'settings'],
] as const;

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Güzellik Merkezi Yönetim Yazılımı',
    canActivate: [landingGuard],
    data: {
      indexable: true,
      description:
        'Güzellik, spa, lazer ve tırnak stüdyoları için randevu takvimi, online randevu linki, AI WhatsApp randevu asistanı, müşteri CRM, paket-seans, kasa ve stok yönetimi tek panelde.',
    },
    loadComponent: () => import('./features/landing/landing').then((m) => m.Landing),
  },
  {
    path: 'login',
    title: 'Giriş yap',
    data: {
      indexable: true,
      description:
        'OdivonPro Beauty yönetim paneline giriş yapın. Randevu, müşteri, seans, kasa ve stok yönetimi tek ekranda.',
    },
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
  },
  {
    path: 'register',
    title: '14 gün ücretsiz deneyin',
    data: {
      indexable: true,
      description:
        'Güzellik merkeziniz için OdivonPro Beauty hesabınızı birkaç dakikada oluşturun. 14 gün ücretsiz, kredi kartı gerekmez.',
    },
    loadComponent: () => import('./features/auth/register/register').then((m) => m.Register),
  },
  {
    path: 'verify-email',
    title: 'E-posta doğrulama',
    loadComponent: () =>
      import('./features/auth/verify-email/verify-email').then((m) => m.VerifyEmail),
  },
  {
    path: 'sifre-belirle',
    title: 'Şifre belirleme',
    loadComponent: () =>
      import('./features/auth/set-password/set-password').then((m) => m.SetPassword),
  },
  {
    path: 'auth/verify-email',
    redirectTo: 'verify-email',
  },
  {
    path: 'onboarding',
    title: 'Kurulum sihirbazı',
    canActivate: [authGuard],
    loadComponent: () => import('./features/onboarding/onboarding').then((m) => m.Onboarding),
  },
  {
    path: 'portal',
    title: 'Müşteri portalı',
    data: {
      indexable: true,
      description:
        'Güzellik merkezinizdeki randevularınızı, paketlerinizi ve kalan seanslarınızı telefon numaranızla güvenle görüntüleyin.',
    },
    loadComponent: () => import('./features/customer-portal/portal/portal').then((m) => m.Portal),
  },
  {
    path: 'pay/:linkId',
    title: 'Güvenli ödeme',
    loadComponent: () =>
      import('./features/payment-links/public-checkout/public-checkout').then(
        (m) => m.PublicCheckout,
      ),
  },
  {
    path: 'book/:slug',
    title: 'Online randevu',
    loadComponent: () =>
      import('./features/online-booking/public-booking/public-booking').then(
        (m) => m.PublicBooking,
      ),
  },
  {
    path: 'terms',
    title: 'Kullanım Şartları',
    data: {
      indexable: true,
      description:
        'OdivonPro Beauty bulut yazılımının kullanım şartları: abonelik, deneme süresi, ödeme, veri sahipliği ve sorumluluklar.',
    },
    loadComponent: () => import('./features/legal/terms').then((m) => m.Terms),
  },
  {
    path: 'privacy',
    title: 'Gizlilik Politikası ve KVKK',
    data: {
      indexable: true,
      description:
        'OdivonPro Beauty KVKK aydınlatma metni: hangi kişisel verileri, hangi amaçla işlediğimiz, aktarım, saklama ve haklarınız.',
    },
    loadComponent: () => import('./features/legal/privacy').then((m) => m.Privacy),
  },
  {
    path: 'cookies',
    title: 'Çerez Politikası',
    data: {
      indexable: true,
      description:
        'OdivonPro Beauty çerez politikası: zorunlu ve analitik çerezler, süreleri ve tercihlerinizi nasıl değiştireceğiniz.',
    },
    loadComponent: () => import('./features/legal/cookies').then((m) => m.Cookies),
  },
  {
    path: 'blog',
    title: 'Blog: güzellik merkezi yönetimi rehberleri',
    data: {
      indexable: true,
      description:
        'Güzellik merkezi, lazer epilasyon ve cilt bakım salonları için randevu yönetimi, paket-seans takibi, online randevu ve işletmecilik rehberleri.',
    },
    loadComponent: () => import('./features/blog/blog-list').then((m) => m.BlogList),
  },
  {
    path: 'blog/:slug',
    // Unknown slugs fall through to the 404 page.
    canMatch: [(_route: Route, segments: UrlSegment[]) => !!findBlogPost(segments[1]?.path)],
    title: (route: ActivatedRouteSnapshot) =>
      findBlogPost(route.paramMap.get('slug'))?.title ?? 'Blog',
    resolve: {
      description: (route: ActivatedRouteSnapshot) =>
        findBlogPost(route.paramMap.get('slug'))?.description,
    },
    data: { indexable: true },
    loadComponent: () => import('./features/blog/blog-article').then((m) => m.BlogArticle),
  },
  { path: 'kullanim-sartlari', redirectTo: 'terms' },
  { path: 'gizlilik-politikasi', redirectTo: 'privacy' },
  { path: 'kvkk', redirectTo: 'privacy' },
  { path: 'cerez-politikasi', redirectTo: 'cookies' },
  {
    path: '',
    canActivate: [authGuard],
    canActivateChild: [subscriptionGuard],
    loadComponent: () => import('./layout/shell/shell').then((m) => m.Shell),
    children: [
      {
        path: 'subscription',
        title: 'Abonelik',
        loadComponent: () =>
          import('./features/subscription/subscription').then((m) => m.Subscription),
      },
      {
        // PayTR ödeme sayfasından dönüş (MainApi returnUrl). Kilitli hesapta da açılır.
        path: 'subscription-result',
        title: 'Ödeme sonucu',
        loadComponent: () =>
          import('./features/subscription/subscription-result').then((m) => m.SubscriptionResult),
      },
      {
        path: 'support',
        title: 'Destek talepleri',
        loadComponent: () => import('./features/support/support').then((m) => m.Support),
      },
      {
        path: 'dashboard',
        title: 'Panel',
        loadComponent: () =>
          import('./features/dashboard/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'appointments',
        title: 'Randevular',
        loadComponent: () =>
          import('./features/appointments/calendar/calendar').then((m) => m.Calendar),
      },
      {
        path: 'booking-link',
        title: 'Randevu linki',
        loadComponent: () =>
          import('./features/online-booking/booking-link/booking-link').then(
            (m) => m.BookingLinkPage,
          ),
      },
      {
        path: 'ai-assistant',
        title: 'AI Randevu Asistanı',
        loadComponent: () =>
          import('./features/ai-assistant/ai-assistant').then((m) => m.AiAssistantPage),
      },
      {
        path: 'reports',
        title: 'Raporlar',
        loadComponent: () => import('./features/reports/reports').then((m) => m.Reports),
      },
      ...workspaceRoutes.map(([path, key]) => workspace(path, WORKSPACES[key])),
      {
        path: 'definitions',
        title: 'Tanımlar',
        loadComponent: () =>
          import('./features/definitions/definitions/definitions').then((m) => m.Definitions),
      },
      {
        path: 'nail-studio',
        title: 'Tırnak stüdyosu',
        loadComponent: () => import('./features/nail-studio/nail-studio').then((m) => m.NailStudio),
      },
      {
        path: 'purchasing',
        title: 'Satın alma',
        loadComponent: () => import('./features/purchasing/purchasing').then((m) => m.Purchasing),
      },
      {
        path: 'payment-links',
        title: 'Ödeme bağlantıları',
        loadComponent: () =>
          import('./features/payment-links/payment-links').then((m) => m.PaymentLinks),
      },
      {
        path: 'sms-settings',
        title: 'SMS ayarları',
        loadComponent: () =>
          import('./features/sms-settings/sms-settings').then((m) => m.SmsSettings),
      },
      {
        path: 'ai-recommendations',
        title: 'Yapay zekâ önerileri',
        loadComponent: () =>
          import('./features/ai/recommendations/recommendations').then((m) => m.Recommendations),
      },
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
    ],
  },
  {
    path: '**',
    title: 'Sayfa bulunamadı',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
