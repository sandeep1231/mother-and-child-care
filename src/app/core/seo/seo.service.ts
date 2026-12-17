import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { environment } from '../../../environments/environment';
import { CLINIC } from '../config/clinic.config';
import { I18nService } from '../i18n/i18n.service';
import { BreadcrumbItem, LocalizedText } from '../models/content.models';
import { breadcrumbSchema } from './structured-data';

export interface PageMeta {
  title: LocalizedText;
  description: LocalizedText;
  /** Router path of the page, e.g. "/doctors". */
  path: string;
  breadcrumbs?: BreadcrumbItem[];
  /** Extra JSON-LD objects (already filtered to approved facts). */
  structuredData?: object[];
  noindex?: boolean;
}

const JSON_LD_ATTR = 'data-cnc-jsonld';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly i18n = inject(I18nService);
  private readonly page = signal<PageMeta | null>(null);
  private readonly siteUrl = (environment.siteUrl ?? '').replace(/\/+$/, '');

  constructor() {
    // Re-apply whenever the page or the language changes.
    effect(() => {
      const page = this.page();
      this.i18n.lang();
      if (page) this.apply(page);
    });
  }

  setPage(page: PageMeta): void {
    this.page.set(page);
  }

  private apply(page: PageMeta): void {
    const name = CLINIC.name;
    const pageTitle = this.i18n.loc(page.title);
    const fullTitle = page.path === '/' ? pageTitle : `${pageTitle} | ${name}`;
    const description = this.i18n.loc(page.description);
    const url = this.siteUrl ? `${this.siteUrl}${page.path === '/' ? '/' : page.path}` : '';

    this.title.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'robots', content: page.noindex ?'noindex, nofollow' : 'index, follow' });
    this.meta.updateTag({ property: 'og:site_name', content: name });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:locale', content: this.i18n.lang() === 'or' ? 'or_IN' : 'en_IN' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary' });

    if (url) {
      this.meta.updateTag({ property: 'og:url', content: url });
      this.meta.updateTag({ property: 'og:image', content: `${this.siteUrl}/assets/brand/og-image.png` });
    } else {
      this.meta.removeTag('property="og:url"');
      this.meta.removeTag('property="og:image"');
    }
    this.setCanonical(url);

    const schemas = [...(page.structuredData ?? [])];
    if (this.siteUrl && page.breadcrumbs?.length) {
      schemas.push(breadcrumbSchema(page.breadcrumbs, this.siteUrl, (t) => this.i18n.loc(t)));
    }
    this.setJsonLd(schemas);
  }

  private setCanonical(url: string): void {
    const head = this.document.head;
    let link = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!url) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setJsonLd(schemas: object[]): void {
    const head = this.document.head;
    head.querySelectorAll(`script[${JSON_LD_ATTR}]`).forEach((el) => el.remove());
    for (const schema of schemas) {
      const script = this.document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute(JSON_LD_ATTR, '');
      // textContent (not innerHTML), with "<" escaped so the JSON can never close the script tag.
      script.textContent = JSON.stringify(schema).replace(/</g, '\\u003c');
      head.appendChild(script);
    }
  }
}
