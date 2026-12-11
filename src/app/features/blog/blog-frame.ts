import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LiveChatWidget } from '../../shared/components/live-chat/live-chat';

/** Header and footer shared by the public blog pages. */
@Component({
  selector: 'app-blog-frame',
  imports: [RouterLink, LiveChatWidget],
  styleUrl: './blog.css',
  template: `
    <header class="blog-header">
      <div class="wrap blog-header__inner">
        <a class="brand" routerLink="/" aria-label="OdivonPro Beauty ana sayfa">
          <span class="brand__mark" aria-hidden="true">O</span>
          <span><strong>OdivonPro</strong><small>Beauty</small></span>
        </a>
        <nav class="blog-header__nav" aria-label="Blog">
          <a routerLink="/blog">Blog</a>
          <a routerLink="/login">Giriş Yap</a>
          <a class="cta" routerLink="/register">14 gün ücretsiz deneyin</a>
        </nav>
      </div>
    </header>
    <main class="wrap wrap--narrow blog-main">
      <ng-content />
    </main>
    <section class="blog-cta" aria-labelledby="blog-cta-title">
      <div class="wrap wrap--narrow">
        <h2 id="blog-cta-title">Salonunuzu tek panelden yönetin</h2>
        <p>
          Randevu, online randevu linki, AI WhatsApp asistanı, müşteri, paket-seans, kasa ve stok
          tek yerde. Kurulum yok, kredi kartı gerekmez.
        </p>
        <a class="cta cta--lg" routerLink="/register">14 gün ücretsiz deneyin</a>
      </div>
    </section>
    <footer class="blog-footer">
      <div class="wrap">
        <a routerLink="/">Ana sayfa</a>
        <a routerLink="/blog">Blog</a>
        <a routerLink="/terms">Kullanım Şartları</a>
        <a routerLink="/privacy">Gizlilik ve KVKK</a>
        <a routerLink="/cookies">Çerez Politikası</a>
      </div>
    </footer>
    <app-live-chat />
  `,
})
export class BlogFrame {}
