import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogFrame } from './blog-frame';
import { BLOG_POSTS } from './blog-posts';
import { formatBlogDate } from './blog-date';

/** Public list of blog posts at /blog. */
@Component({
  selector: 'app-blog-list',
  imports: [RouterLink, BlogFrame],
  styleUrl: './blog.css',
  template: `
    <app-blog-frame>
      <h1 class="blog-title">Güzellik merkezleri için rehberler</h1>
      <p class="blog-lead">
        Randevu yönetimi, paket ve seans takibi, online randevu ve salon işletmeciliği üzerine
        pratik yazılar.
      </p>
      <ul class="post-list">
        @for (post of posts; track post.slug) {
          <li>
            <a class="post-card" [routerLink]="['/blog', post.slug]">
              <span class="post-card__tag">{{ post.tag }}</span>
              <h2>{{ post.title }}</h2>
              <p>{{ post.description }}</p>
              <span class="post-card__meta"
                >{{ date(post.date) }} · {{ post.readMinutes }} dk okuma</span
              >
            </a>
          </li>
        }
      </ul>
    </app-blog-frame>
  `,
})
export class BlogList {
  protected readonly posts = BLOG_POSTS;
  protected readonly date = formatBlogDate;
}
