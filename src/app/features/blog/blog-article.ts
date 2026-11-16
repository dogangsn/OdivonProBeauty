import { DOCUMENT } from '@angular/common';
import { Component, OnDestroy, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { SITE_NAME, SITE_URL } from '../../core/seo/site';
import { BLOG_CONTENT } from './blog-content';
import { BlogFrame } from './blog-frame';
import { formatBlogDate } from './blog-date';
import { BLOG_POSTS, findBlogPost } from './blog-posts';

const JSONLD_ID = 'blog-article-jsonld';

/**
 * One blog post at /blog/:slug. The route only matches known slugs, so the
 * post is always found; the title and description come from the route.
 */
@Component({
  selector: 'app-blog-article',
  imports: [RouterLink, BlogFrame],
  styleUrl: './blog.css',
  template: `
    <app-blog-frame>
      @if (post(); as p) {
        <nav class="crumbs" aria-label="Sayfa yolu">
          <a routerLink="/">Ana sayfa</a> / <a routerLink="/blog">Blog</a>
        </nav>
        <article class="article">
          <span class="post-card__tag">{{ p.tag }}</span>
          <h1 class="blog-title">{{ p.title }}</h1>
          <p class="post-card__meta">{{ date(p.date) }} · {{ p.readMinutes }} dk okuma</p>
          <div class="article__body" [innerHTML]="body()"></div>
        </article>
        @if (others().length) {
          <aside class="related" aria-labelledby="related-title">
            <h2 id="related-title">Diğer yazılar</h2>
            <ul>
              @for (other of others(); track other.slug) {
                <li>
                  <a [routerLink]="['/blog', other.slug]">{{ other.title }}</a>
                </li>
              }
            </ul>
          </aside>
        }
      }
    </app-blog-frame>
  `,
})
export class BlogArticle implements OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly slug = toSignal(
    inject(ActivatedRoute).paramMap.pipe(map((params) => params.get('slug'))),
  );

  protected readonly date = formatBlogDate;
  protected readonly post = computed(() => findBlogPost(this.slug()));
  protected readonly body = computed(() => BLOG_CONTENT[this.post()?.slug ?? ''] ?? '');
  protected readonly others = computed(() =>
    BLOG_POSTS.filter((item) => item.slug !== this.post()?.slug),
  );

  constructor() {
    effect(() => {
      const post = this.post();
      this.document.getElementById(JSONLD_ID)?.remove();
      if (!post) return;
      const url = `${SITE_URL}/blog/${post.slug}`;
      const script = this.document.createElement('script');
      script.type = 'application/ld+json';
      script.id = JSONLD_ID;
      script.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.date,
        inLanguage: 'tr-TR',
        mainEntityOfPage: url,
        url,
        image: `${SITE_URL}/landing/og-image.jpg`,
        author: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          logo: { '@type': 'ImageObject', url: `${SITE_URL}/icons/icon-512x512.png` },
        },
      });
      this.document.head.appendChild(script);
    });
  }

  ngOnDestroy(): void {
    this.document.getElementById(JSONLD_ID)?.remove();
  }
}
