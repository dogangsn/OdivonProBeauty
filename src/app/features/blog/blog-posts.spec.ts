import { BLOG_CONTENT } from './blog-content';
import { BLOG_POSTS, findBlogPost } from './blog-posts';

describe('blog posts', () => {
  it('has a body for every post and no orphan bodies', () => {
    const slugs = BLOG_POSTS.map((post) => post.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(BLOG_CONTENT[slug]?.length).toBeGreaterThan(500);
    expect(Object.keys(BLOG_CONTENT).sort()).toEqual([...slugs].sort());
  });

  it('keeps descriptions short enough for search results and avoids prices', () => {
    for (const post of BLOG_POSTS) {
      expect(post.description.length).toBeLessThanOrEqual(200);
      expect(`${post.title} ${post.description} ${BLOG_CONTENT[post.slug]}`).not.toMatch(
        /₺|\bTL\b/,
      );
    }
  });

  it('finds posts by slug', () => {
    expect(findBlogPost(BLOG_POSTS[0].slug)).toBe(BLOG_POSTS[0]);
    expect(findBlogPost('yok')).toBeUndefined();
    expect(findBlogPost(null)).toBeUndefined();
  });
});
