# Complete SEO Implementation Guide — Angular + Netlify

A practical, code-first guide for technical SEO, Angular-specific setup, performance, and on-page SEO. Examples use a **learning platform for prompt engineering** where noted; the same patterns apply to any Angular SPA.

---

## 1. Technical SEO Setup

### 1.1 Meta title and description best practices

| Rule | Recommendation |
|------|-----------------|
| **Title length** | 50–60 characters (Google truncates after ~60). |
| **Description** | 150–160 characters; include primary keyword and a clear CTA. |
| **Uniqueness** | Every route should have a unique title and description. |
| **Keyword placement** | Primary keyword near the start of title and description. |
| **Brand** | End title with brand, e.g. `Page Title \| Your Brand`. |

**Example (prompt-engineering learning platform):**

```html
<title>Learn Prompt Engineering | Free Courses & Guides | Prompt Academy</title>
<meta name="description" content="Master prompt engineering with free courses, templates, and best practices. From basics to advanced LLM prompting. Start learning today.">
```

### 1.2 Dynamic meta tags in Angular

Use Angular’s `Meta` and `Title` services so each route can set its own meta. The project includes a shared **SeoService** that sets title, description, canonical, Open Graph, and Twitter tags.

**Example: set meta in a page component (e.g. course page):**

```typescript
// course.component.ts
import { SeoService } from '../../core/services/seo.service';

export class CourseComponent implements OnInit {
  private seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.setPageMeta({
      title: 'Introduction to Prompt Engineering',
      description: 'Learn the fundamentals of writing effective prompts for LLMs. Covers structure, examples, and common patterns.',
      canonicalPath: '/courses/intro-prompt-engineering',
      image: 'https://saflinkgroup.net/assets/og-intro-course.jpg',
      ogType: 'article'
    });
  }
}
```

**SeoService usage (already in project):**

```typescript
// core/services/seo.service.ts — setPageMeta() sets:
// - document title
// - meta name="description"
// - link rel="canonical"
// - Open Graph (og:title, og:description, og:url, og:image, og:type, og:site_name)
// - Twitter (twitter:card, twitter:title, twitter:description, twitter:image)
```

### 1.3 Open Graph and Twitter tags

In `index.html` you have default OG/Twitter tags. The SeoService **updates** them on navigation so each page can have its own share preview.

**Recommended tags:**

- **OG:** `og:title`, `og:description`, `og:url`, `og:image`, `og:type`, `og:site_name`, `og:locale`.
- **Twitter:** `twitter:card` (e.g. `summary_large_image`), `twitter:title`, `twitter:description`, `twitter:image`.

**Example (article page for a learning platform):**

```typescript
this.seo.setPageMeta({
  title: 'Advanced Prompt Patterns',
  description: 'Chain-of-thought, few-shot, and role-based prompting techniques.',
  canonicalPath: '/blog/advanced-prompt-patterns',
  image: 'https://saflinkgroup.net/assets/og-advanced-patterns.jpg',
  ogType: 'article',
  siteOrigin: 'https://saflinkgroup.net'
});
```

### 1.4 Canonical tags

- One canonical URL per page to avoid duplicate content.
- Use absolute URLs: `https://saflinkgroup.net/courses/intro`.
- SeoService sets `<link rel="canonical" href="...">` from `canonicalPath` + `siteOrigin`.

**Set origin once (e.g. in `main.ts` or `AppComponent`):**

```typescript
this.seo.setOrigin('https://saflinkgroup.net');
```

### 1.5 robots.txt

Location: `src/assets/robots.txt` (served at `/robots.txt`).

**Example (allow all, point to sitemap):**

```txt
User-agent: *
Allow: /

Sitemap: https://saflinkgroup.net/sitemap.xml
```

The project is configured for `https://saflinkgroup.net`.

### 1.6 Sitemap.xml

Location: `src/assets/sitemap.xml` (served at `/sitemap.xml`).

**Example structure:**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://saflinkgroup.net/</loc>
    <lastmod>2025-02-25</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://saflinkgroup.net/courses</loc>
    <lastmod>2025-02-25</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://saflinkgroup.net/courses/prompt-basics</loc>
    <lastmod>2025-02-25</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

**For many URLs:** generate `sitemap.xml` at build time (Node script reading routes or CMS) and output to `src/assets/` or `dist` so it’s served at `/sitemap.xml`.

### 1.7 Structured data (Schema.org JSON-LD)

Use JSON-LD for Organization, WebSite, Course, Article, etc. The project’s SeoService has `setStructuredData(data, scriptId)`.

**Example: Organization + WebSite (home):**

```typescript
this.seo.setStructuredData({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Prompt Academy',
  url: 'https://saflinkgroup.net',
  description: 'Learn prompt engineering with free courses and guides.',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    url: 'https://saflinkgroup.net/contact'
  }
});
```

**Example: Course (learning platform):**

```json
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Introduction to Prompt Engineering",
  "description": "Learn the fundamentals of writing effective prompts for LLMs.",
  "provider": {
    "@type": "Organization",
    "name": "Prompt Academy"
  },
  "url": "https://saflinkgroup.net/courses/intro-prompt-engineering"
}
```

**Example: Article (blog):**

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "10 Prompt Engineering Best Practices",
  "author": { "@type": "Organization", "name": "Prompt Academy" },
  "datePublished": "2025-02-25",
  "dateModified": "2025-02-25"
}
```

Validate: [Google Rich Results Test](https://search.google.com/test/rich-results).

---

## 2. Angular-specific SEO

### 2.1 Server-side rendering (Angular Universal)

SPAs render content in the browser, so crawlers that don’t run JS may only see the initial HTML. **Angular Universal (SSR)** renders the app on the server so the initial response includes full HTML and meta.

- **Pros:** Better crawlability, faster first paint, meta and JSON-LD in initial HTML.
- **Cons:** More complex build and hosting (Node server or adapter).

**Add SSR (Angular 17+):**

```bash
ng add @angular/ssr
```

Then deploy the server (e.g. Node) or use a static adapter and pre-render (see below).

### 2.2 Pre-rendering (static routes)

If you don’t need full SSR, you can **pre-render** key routes at build time so each route gets its own `index.html` with correct meta and content. Useful for marketing and core pages.

- Use `@angular/ssr` with a **prerender** strategy, or
- A build script that generates static HTML for each route (e.g. using Puppeteer or the Angular prerender builder).

**Lazy loading and crawlability:** Pre-rendered or server-rendered HTML already contains the content; lazy-loaded chunks don’t block indexing of that content. For client-only dynamic routes, ensure meta is set in Angular (e.g. via SeoService) and consider SSR for those routes if they’re important for SEO.

### 2.3 SEO for dynamic routes

For routes like `/courses/:slug`:

1. **Set meta in the component** using SeoService and data from a service or resolver (e.g. course title, description, image).
2. **Canonical:** Use the current path (e.g. `/courses/prompt-basics`) so the canonical URL is stable.
3. **Structured data:** Inject Course or Article JSON-LD in the same component using `setStructuredData`.

**Example: dynamic course page:**

```typescript
// course.component.ts
this.route.params.subscribe(params => {
  const slug = params['slug'];
  this.courseService.getBySlug(slug).subscribe(course => {
    this.seo.setPageMeta({
      title: course.title,
      description: course.description,
      canonicalPath: `/courses/${slug}`,
      image: course.ogImage
    });
    this.seo.setStructuredData(this.toCourseSchema(course));
  });
});
```

### 2.4 Lazy loading and crawlability

- **Crawlability:** With SSR or pre-rendering, crawlers see the full page. Without it, they rely on your initial HTML + meta; updating meta in Angular (SeoService) still helps for crawlers that execute JS (e.g. Googlebot).
- **Performance:** Lazy loading improves LCP and FID by reducing initial bundle size. Keep critical route and above-the-fold code in the main bundle when possible.

---

## 3. Performance optimization

### 3.1 Core Web Vitals

| Metric | Target | Tips |
|--------|--------|------|
| **LCP** (Largest Contentful Paint) | &lt; 2.5s | Optimize hero image, preload LCP image, reduce render-blocking CSS/JS. |
| **INP / FID** (Interactivity) | &lt; 100ms | Minimize main-thread work, break up long tasks, defer non-critical JS. |
| **CLS** (Cumulative Layout Shift) | &lt; 0.1 | Set dimensions on images and ads, reserve space for dynamic content. |

**Angular:** Use `NgOptimizedImage` for images; avoid layout shifts by setting width/height or aspect ratio.

### 3.2 Image optimization

- Use **NgOptimizedImage** (`priority` for LCP image).
- Preload the LCP image: `<link rel="preload" as="image" href="hero.jpg">`.
- Prefer WebP/AVIF with fallbacks; responsive `srcset` where appropriate.

### 3.3 Compression and caching (Netlify)

Netlify applies **Brotli/Gzip** automatically. Control caching via headers in `netlify.toml` (already added in this project):

- Long-lived cache for hashed JS/CSS and `/assets/*`.
- Short/no cache for `index.html`.
- Short cache for `robots.txt` and `sitemap.xml`.

### 3.4 Netlify configuration for performance headers

See `netlify.toml` in the project root for:

- `Cache-Control` for `.js`, `.css`, `/assets/*`, `index.html`, `robots.txt`, `sitemap.xml`.

---

## 4. On-page SEO checklist

### 4.1 Heading structure (H1–H6)

- **One H1 per page** (e.g. main course or article title).
- Logical order: H1 → H2 → H3; don’t skip levels.
- Include target keywords in headings where it reads naturally.

**Example (course page):**

```html
<h1>Introduction to Prompt Engineering</h1>
<section>
  <h2>What is a prompt?</h2>
  <h3>Structure of a good prompt</h3>
  <h3>Common mistakes</h3>
</section>
<section>
  <h2>Practice exercises</h2>
</section>
```

### 4.2 Keyword placement

- Primary keyword in: title, meta description, H1, first paragraph, one or two H2s.
- Use natural language; avoid stuffing.

### 4.3 Internal linking

- Link from home and category pages to important courses/articles.
- Use descriptive anchor text (e.g. “Learn prompt engineering basics” instead of “Click here”).
- Footer/nav links to key pages (About, Contact, main categories) help discovery and SEO.

### 4.4 URL structure

- Short, readable, keyword-relevant: `/courses/prompt-engineering-basics`.
- Use hyphens; avoid query-only keys for main content: prefer `/courses/intro` over `?page=intro`.

---

## 5. Quick reference — files and examples

### Example: Angular Meta/Title (via SeoService)

```typescript
// In any page component
private seo = inject(SeoService);

ngOnInit(): void {
  this.seo.setPageMeta({
    title: 'Page Title',
    description: 'Page description 150–160 chars.',
    canonicalPath: '/this-page',
    image: 'https://saflinkgroup.net/og-image.jpg',
    ogType: 'website',
    siteOrigin: 'https://saflinkgroup.net'
  });
  this.seo.setStructuredData({ /* JSON-LD */ });
}
```

### Example: robots.txt (already in `src/assets/robots.txt`)

```txt
User-agent: *
Allow: /
Sitemap: https://saflinkgroup.net/sitemap.xml
```

### Example: sitemap.xml (already in `src/assets/sitemap.xml`)

Update `<lastmod>` per route when you change content; domain is set to `https://saflinkgroup.net`.

### Example: JSON-LD (Course for learning platform)

```typescript
this.seo.setStructuredData({
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'Prompt Engineering Basics',
  description: '...',
  provider: { '@type': 'Organization', name: 'Your Brand' },
  url: 'https://saflinkgroup.net/courses/prompt-basics'
});
```

### Replace before production

- Domain is set to `https://saflinkgroup.net` in index.html, robots.txt, sitemap.xml, and SeoService.
- Default meta in `index.html` and in each page’s `setPageMeta()` with your real titles, descriptions, and OG image URLs.

---

## Summary

| Area | What’s done in this project |
|------|-----------------------------|
| **Technical SEO** | SeoService (title, description, canonical, OG, Twitter), default meta in index.html, robots.txt, sitemap.xml. |
| **Angular** | Per-page meta via SeoService; home page example with Organization schema. |
| **Performance** | Netlify cache headers in netlify.toml; use NgOptimizedImage and preload for LCP. |
| **On-page** | Structure and checklist in this doc; apply H1/H2, keywords, internal links, URLs per page. |

Optional next steps: add Angular Universal (SSR) or pre-rendering for critical routes, generate sitemap from routes or CMS at build time, and set `SeoService.setOrigin()` from environment or config so canonicals and OG URLs use the correct domain.
