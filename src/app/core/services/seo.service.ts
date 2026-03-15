import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export interface SeoMeta {
  title: string;
  description: string;
  /** Without origin; e.g. /courses/prompt-basics */
  canonicalPath?: string;
  /** Absolute image URL for OG/Twitter */
  image?: string;
  /** e.g. article, website */
  ogType?: string;
  /** No trailing slash */
  siteOrigin?: string;
}

/** Default origin for canonical/OG URLs. Set in environment or build. */
const DEFAULT_ORIGIN = 'https://saflinkgroup.net';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private origin = DEFAULT_ORIGIN;

  setOrigin(origin: string): void {
    this.origin = origin.replace(/\/$/, '');
  }

  /**
   * Set meta title, description, canonical, Open Graph, and Twitter tags.
   * Call from each page (e.g. in ngOnInit or route resolve).
   */
  setPageMeta(options: SeoMeta): void {
    const {
      title,
      description,
      canonicalPath,
      image,
      ogType = 'website',
      siteOrigin = this.origin
    } = options;

    const fullTitle = title.includes('|') ? title : `${title} | Your Brand`;
    const canonicalUrl = canonicalPath ? `${siteOrigin}${canonicalPath.startsWith('/') ? canonicalPath : '/' + canonicalPath}` : siteOrigin + '/';
    const imageUrl = image?.startsWith('http') ? image : image ? `${siteOrigin}${image.startsWith('/') ? image : '/' + image}` : `${siteOrigin}/assets/og-default.png`;

    this.title.setTitle(fullTitle);

    this.meta.updateTag({ name: 'description', content: description });

    let linkCanonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonicalUrl);

    const ogTags: Record<string, string> = {
      'og:title': fullTitle,
      'og:description': description,
      'og:url': canonicalUrl,
      'og:type': ogType,
      'og:image': imageUrl,
      'og:site_name': 'Saflink Group'
    };
    Object.entries(ogTags).forEach(([key, value]) => {
      this.meta.updateTag({ property: key, content: value });
    });

    const twitterTags: Record<string, string> = {
      'twitter:card': 'summary_large_image',
      'twitter:title': fullTitle,
      'twitter:description': description,
      'twitter:image': imageUrl
    };
    Object.entries(twitterTags).forEach(([key, value]) => {
      this.meta.updateTag({ name: key, content: value });
    });
  }

  /**
   * Inject JSON-LD structured data into the page.
   * Call once per page; pass the script ID to update existing or add new.
   */
  setStructuredData(data: object, scriptId = 'application-ld-json'): void {
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }

  removeStructuredData(scriptId = 'application-ld-json'): void {
    document.getElementById(scriptId)?.remove();
  }
}
